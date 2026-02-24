import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

/** Routes publiques (sans JWT) : auth, health, contact, checkout, commandes clients, catalogue (GET articles/familles/maisons) */
const PUBLIC_PATHS: { path: string; method?: string }[] = [
  { path: '/api/auth/login', method: 'POST' },
  { path: '/api/health' },
  { path: '/api/contact', method: 'POST' },
  { path: '/api/checkout/session', method: 'POST' },
  { path: '/api/commandes-clients', method: 'POST' },
  { path: '/api/commandes-clients/', method: 'GET' }, // GET :id
  { path: '/api/articles', method: 'GET' },
  { path: '/api/familles', method: 'GET' },
  { path: '/api/maisons', method: 'GET' },
];

function isPublic(req: Request): boolean {
  const url = req.url.split('?')[0];
  const method = req.method;
  for (const { path, method: m } of PUBLIC_PATHS) {
    if (m && m !== method) continue;
    if (path.endsWith('/') && url.startsWith(path)) return true;
    if (path === url || url.startsWith(path + '/')) return true;
  }
  return false;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    if (isPublic(request)) return true;

    const auth = request.headers.authorization;
    const token = auth?.startsWith('Bearer ') ? auth.slice(7) : null;
    if (!token) throw new UnauthorizedException('Token manquant');

    try {
      const payload = this.jwtService.verify(token);
      if (payload.type !== 'backoffice') throw new UnauthorizedException('Token invalide');
      (request as Request & { user?: unknown }).user = payload;
      return true;
    } catch {
      throw new UnauthorizedException('Token invalide ou expiré');
    }
  }
}
