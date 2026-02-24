
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Famille
 * 
 */
export type Famille = $Result.DefaultSelection<Prisma.$FamillePayload>
/**
 * Model Maison
 * 
 */
export type Maison = $Result.DefaultSelection<Prisma.$MaisonPayload>
/**
 * Model Fournisseur
 * 
 */
export type Fournisseur = $Result.DefaultSelection<Prisma.$FournisseurPayload>
/**
 * Model Client
 * 
 */
export type Client = $Result.DefaultSelection<Prisma.$ClientPayload>
/**
 * Model Article
 * 
 */
export type Article = $Result.DefaultSelection<Prisma.$ArticlePayload>
/**
 * Model MouvementStock
 * 
 */
export type MouvementStock = $Result.DefaultSelection<Prisma.$MouvementStockPayload>
/**
 * Model CommandeFournisseur
 * 
 */
export type CommandeFournisseur = $Result.DefaultSelection<Prisma.$CommandeFournisseurPayload>
/**
 * Model LigneCommandeFournisseur
 * 
 */
export type LigneCommandeFournisseur = $Result.DefaultSelection<Prisma.$LigneCommandeFournisseurPayload>
/**
 * Model CommandeClient
 * 
 */
export type CommandeClient = $Result.DefaultSelection<Prisma.$CommandeClientPayload>
/**
 * Model LigneCommandeClient
 * 
 */
export type LigneCommandeClient = $Result.DefaultSelection<Prisma.$LigneCommandeClientPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const FamilleType: {
  ROUGE: 'ROUGE',
  BLANC: 'BLANC',
  ROSE: 'ROSE',
  BULLES: 'BULLES',
  LIQUOREUX: 'LIQUOREUX',
  AUTRE: 'AUTRE'
};

export type FamilleType = (typeof FamilleType)[keyof typeof FamilleType]


export const StatutCommandeFournisseur: {
  BROUILLON: 'BROUILLON',
  EN_ATTENTE: 'EN_ATTENTE',
  ENVOYEE: 'ENVOYEE',
  RECUE: 'RECUE',
  ANNULEE: 'ANNULEE'
};

export type StatutCommandeFournisseur = (typeof StatutCommandeFournisseur)[keyof typeof StatutCommandeFournisseur]


export const StatutCommandeClient: {
  PANIER: 'PANIER',
  VALIDEE: 'VALIDEE',
  EXPEDIEE: 'EXPEDIEE',
  ANNULEE: 'ANNULEE'
};

export type StatutCommandeClient = (typeof StatutCommandeClient)[keyof typeof StatutCommandeClient]


export const TypeMouvementStock: {
  ENTREE: 'ENTREE',
  SORTIE: 'SORTIE',
  INVENTAIRE: 'INVENTAIRE',
  AJUSTEMENT: 'AJUSTEMENT'
};

export type TypeMouvementStock = (typeof TypeMouvementStock)[keyof typeof TypeMouvementStock]

}

export type FamilleType = $Enums.FamilleType

export const FamilleType: typeof $Enums.FamilleType

export type StatutCommandeFournisseur = $Enums.StatutCommandeFournisseur

export const StatutCommandeFournisseur: typeof $Enums.StatutCommandeFournisseur

export type StatutCommandeClient = $Enums.StatutCommandeClient

export const StatutCommandeClient: typeof $Enums.StatutCommandeClient

export type TypeMouvementStock = $Enums.TypeMouvementStock

export const TypeMouvementStock: typeof $Enums.TypeMouvementStock

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Familles
 * const familles = await prisma.famille.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Familles
   * const familles = await prisma.famille.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.famille`: Exposes CRUD operations for the **Famille** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Familles
    * const familles = await prisma.famille.findMany()
    * ```
    */
  get famille(): Prisma.FamilleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.maison`: Exposes CRUD operations for the **Maison** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Maisons
    * const maisons = await prisma.maison.findMany()
    * ```
    */
  get maison(): Prisma.MaisonDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.fournisseur`: Exposes CRUD operations for the **Fournisseur** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Fournisseurs
    * const fournisseurs = await prisma.fournisseur.findMany()
    * ```
    */
  get fournisseur(): Prisma.FournisseurDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.client`: Exposes CRUD operations for the **Client** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Clients
    * const clients = await prisma.client.findMany()
    * ```
    */
  get client(): Prisma.ClientDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.article`: Exposes CRUD operations for the **Article** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Articles
    * const articles = await prisma.article.findMany()
    * ```
    */
  get article(): Prisma.ArticleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.mouvementStock`: Exposes CRUD operations for the **MouvementStock** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MouvementStocks
    * const mouvementStocks = await prisma.mouvementStock.findMany()
    * ```
    */
  get mouvementStock(): Prisma.MouvementStockDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.commandeFournisseur`: Exposes CRUD operations for the **CommandeFournisseur** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CommandeFournisseurs
    * const commandeFournisseurs = await prisma.commandeFournisseur.findMany()
    * ```
    */
  get commandeFournisseur(): Prisma.CommandeFournisseurDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.ligneCommandeFournisseur`: Exposes CRUD operations for the **LigneCommandeFournisseur** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LigneCommandeFournisseurs
    * const ligneCommandeFournisseurs = await prisma.ligneCommandeFournisseur.findMany()
    * ```
    */
  get ligneCommandeFournisseur(): Prisma.LigneCommandeFournisseurDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.commandeClient`: Exposes CRUD operations for the **CommandeClient** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CommandeClients
    * const commandeClients = await prisma.commandeClient.findMany()
    * ```
    */
  get commandeClient(): Prisma.CommandeClientDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.ligneCommandeClient`: Exposes CRUD operations for the **LigneCommandeClient** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LigneCommandeClients
    * const ligneCommandeClients = await prisma.ligneCommandeClient.findMany()
    * ```
    */
  get ligneCommandeClient(): Prisma.LigneCommandeClientDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.2
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Famille: 'Famille',
    Maison: 'Maison',
    Fournisseur: 'Fournisseur',
    Client: 'Client',
    Article: 'Article',
    MouvementStock: 'MouvementStock',
    CommandeFournisseur: 'CommandeFournisseur',
    LigneCommandeFournisseur: 'LigneCommandeFournisseur',
    CommandeClient: 'CommandeClient',
    LigneCommandeClient: 'LigneCommandeClient'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "famille" | "maison" | "fournisseur" | "client" | "article" | "mouvementStock" | "commandeFournisseur" | "ligneCommandeFournisseur" | "commandeClient" | "ligneCommandeClient"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Famille: {
        payload: Prisma.$FamillePayload<ExtArgs>
        fields: Prisma.FamilleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FamilleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FamillePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FamilleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FamillePayload>
          }
          findFirst: {
            args: Prisma.FamilleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FamillePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FamilleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FamillePayload>
          }
          findMany: {
            args: Prisma.FamilleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FamillePayload>[]
          }
          create: {
            args: Prisma.FamilleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FamillePayload>
          }
          createMany: {
            args: Prisma.FamilleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FamilleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FamillePayload>[]
          }
          delete: {
            args: Prisma.FamilleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FamillePayload>
          }
          update: {
            args: Prisma.FamilleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FamillePayload>
          }
          deleteMany: {
            args: Prisma.FamilleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FamilleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FamilleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FamillePayload>[]
          }
          upsert: {
            args: Prisma.FamilleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FamillePayload>
          }
          aggregate: {
            args: Prisma.FamilleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFamille>
          }
          groupBy: {
            args: Prisma.FamilleGroupByArgs<ExtArgs>
            result: $Utils.Optional<FamilleGroupByOutputType>[]
          }
          count: {
            args: Prisma.FamilleCountArgs<ExtArgs>
            result: $Utils.Optional<FamilleCountAggregateOutputType> | number
          }
        }
      }
      Maison: {
        payload: Prisma.$MaisonPayload<ExtArgs>
        fields: Prisma.MaisonFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MaisonFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaisonPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MaisonFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaisonPayload>
          }
          findFirst: {
            args: Prisma.MaisonFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaisonPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MaisonFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaisonPayload>
          }
          findMany: {
            args: Prisma.MaisonFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaisonPayload>[]
          }
          create: {
            args: Prisma.MaisonCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaisonPayload>
          }
          createMany: {
            args: Prisma.MaisonCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MaisonCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaisonPayload>[]
          }
          delete: {
            args: Prisma.MaisonDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaisonPayload>
          }
          update: {
            args: Prisma.MaisonUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaisonPayload>
          }
          deleteMany: {
            args: Prisma.MaisonDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MaisonUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MaisonUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaisonPayload>[]
          }
          upsert: {
            args: Prisma.MaisonUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaisonPayload>
          }
          aggregate: {
            args: Prisma.MaisonAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMaison>
          }
          groupBy: {
            args: Prisma.MaisonGroupByArgs<ExtArgs>
            result: $Utils.Optional<MaisonGroupByOutputType>[]
          }
          count: {
            args: Prisma.MaisonCountArgs<ExtArgs>
            result: $Utils.Optional<MaisonCountAggregateOutputType> | number
          }
        }
      }
      Fournisseur: {
        payload: Prisma.$FournisseurPayload<ExtArgs>
        fields: Prisma.FournisseurFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FournisseurFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FournisseurPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FournisseurFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FournisseurPayload>
          }
          findFirst: {
            args: Prisma.FournisseurFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FournisseurPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FournisseurFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FournisseurPayload>
          }
          findMany: {
            args: Prisma.FournisseurFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FournisseurPayload>[]
          }
          create: {
            args: Prisma.FournisseurCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FournisseurPayload>
          }
          createMany: {
            args: Prisma.FournisseurCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FournisseurCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FournisseurPayload>[]
          }
          delete: {
            args: Prisma.FournisseurDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FournisseurPayload>
          }
          update: {
            args: Prisma.FournisseurUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FournisseurPayload>
          }
          deleteMany: {
            args: Prisma.FournisseurDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FournisseurUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FournisseurUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FournisseurPayload>[]
          }
          upsert: {
            args: Prisma.FournisseurUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FournisseurPayload>
          }
          aggregate: {
            args: Prisma.FournisseurAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFournisseur>
          }
          groupBy: {
            args: Prisma.FournisseurGroupByArgs<ExtArgs>
            result: $Utils.Optional<FournisseurGroupByOutputType>[]
          }
          count: {
            args: Prisma.FournisseurCountArgs<ExtArgs>
            result: $Utils.Optional<FournisseurCountAggregateOutputType> | number
          }
        }
      }
      Client: {
        payload: Prisma.$ClientPayload<ExtArgs>
        fields: Prisma.ClientFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ClientFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ClientFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientPayload>
          }
          findFirst: {
            args: Prisma.ClientFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ClientFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientPayload>
          }
          findMany: {
            args: Prisma.ClientFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientPayload>[]
          }
          create: {
            args: Prisma.ClientCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientPayload>
          }
          createMany: {
            args: Prisma.ClientCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ClientCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientPayload>[]
          }
          delete: {
            args: Prisma.ClientDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientPayload>
          }
          update: {
            args: Prisma.ClientUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientPayload>
          }
          deleteMany: {
            args: Prisma.ClientDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ClientUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ClientUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientPayload>[]
          }
          upsert: {
            args: Prisma.ClientUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientPayload>
          }
          aggregate: {
            args: Prisma.ClientAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateClient>
          }
          groupBy: {
            args: Prisma.ClientGroupByArgs<ExtArgs>
            result: $Utils.Optional<ClientGroupByOutputType>[]
          }
          count: {
            args: Prisma.ClientCountArgs<ExtArgs>
            result: $Utils.Optional<ClientCountAggregateOutputType> | number
          }
        }
      }
      Article: {
        payload: Prisma.$ArticlePayload<ExtArgs>
        fields: Prisma.ArticleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArticleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticlePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArticleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticlePayload>
          }
          findFirst: {
            args: Prisma.ArticleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticlePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArticleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticlePayload>
          }
          findMany: {
            args: Prisma.ArticleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticlePayload>[]
          }
          create: {
            args: Prisma.ArticleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticlePayload>
          }
          createMany: {
            args: Prisma.ArticleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ArticleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticlePayload>[]
          }
          delete: {
            args: Prisma.ArticleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticlePayload>
          }
          update: {
            args: Prisma.ArticleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticlePayload>
          }
          deleteMany: {
            args: Prisma.ArticleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArticleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ArticleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticlePayload>[]
          }
          upsert: {
            args: Prisma.ArticleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArticlePayload>
          }
          aggregate: {
            args: Prisma.ArticleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArticle>
          }
          groupBy: {
            args: Prisma.ArticleGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArticleGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArticleCountArgs<ExtArgs>
            result: $Utils.Optional<ArticleCountAggregateOutputType> | number
          }
        }
      }
      MouvementStock: {
        payload: Prisma.$MouvementStockPayload<ExtArgs>
        fields: Prisma.MouvementStockFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MouvementStockFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MouvementStockPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MouvementStockFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MouvementStockPayload>
          }
          findFirst: {
            args: Prisma.MouvementStockFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MouvementStockPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MouvementStockFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MouvementStockPayload>
          }
          findMany: {
            args: Prisma.MouvementStockFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MouvementStockPayload>[]
          }
          create: {
            args: Prisma.MouvementStockCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MouvementStockPayload>
          }
          createMany: {
            args: Prisma.MouvementStockCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MouvementStockCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MouvementStockPayload>[]
          }
          delete: {
            args: Prisma.MouvementStockDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MouvementStockPayload>
          }
          update: {
            args: Prisma.MouvementStockUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MouvementStockPayload>
          }
          deleteMany: {
            args: Prisma.MouvementStockDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MouvementStockUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MouvementStockUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MouvementStockPayload>[]
          }
          upsert: {
            args: Prisma.MouvementStockUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MouvementStockPayload>
          }
          aggregate: {
            args: Prisma.MouvementStockAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMouvementStock>
          }
          groupBy: {
            args: Prisma.MouvementStockGroupByArgs<ExtArgs>
            result: $Utils.Optional<MouvementStockGroupByOutputType>[]
          }
          count: {
            args: Prisma.MouvementStockCountArgs<ExtArgs>
            result: $Utils.Optional<MouvementStockCountAggregateOutputType> | number
          }
        }
      }
      CommandeFournisseur: {
        payload: Prisma.$CommandeFournisseurPayload<ExtArgs>
        fields: Prisma.CommandeFournisseurFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CommandeFournisseurFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeFournisseurPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CommandeFournisseurFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeFournisseurPayload>
          }
          findFirst: {
            args: Prisma.CommandeFournisseurFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeFournisseurPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CommandeFournisseurFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeFournisseurPayload>
          }
          findMany: {
            args: Prisma.CommandeFournisseurFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeFournisseurPayload>[]
          }
          create: {
            args: Prisma.CommandeFournisseurCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeFournisseurPayload>
          }
          createMany: {
            args: Prisma.CommandeFournisseurCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CommandeFournisseurCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeFournisseurPayload>[]
          }
          delete: {
            args: Prisma.CommandeFournisseurDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeFournisseurPayload>
          }
          update: {
            args: Prisma.CommandeFournisseurUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeFournisseurPayload>
          }
          deleteMany: {
            args: Prisma.CommandeFournisseurDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CommandeFournisseurUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CommandeFournisseurUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeFournisseurPayload>[]
          }
          upsert: {
            args: Prisma.CommandeFournisseurUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeFournisseurPayload>
          }
          aggregate: {
            args: Prisma.CommandeFournisseurAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCommandeFournisseur>
          }
          groupBy: {
            args: Prisma.CommandeFournisseurGroupByArgs<ExtArgs>
            result: $Utils.Optional<CommandeFournisseurGroupByOutputType>[]
          }
          count: {
            args: Prisma.CommandeFournisseurCountArgs<ExtArgs>
            result: $Utils.Optional<CommandeFournisseurCountAggregateOutputType> | number
          }
        }
      }
      LigneCommandeFournisseur: {
        payload: Prisma.$LigneCommandeFournisseurPayload<ExtArgs>
        fields: Prisma.LigneCommandeFournisseurFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LigneCommandeFournisseurFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeFournisseurPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LigneCommandeFournisseurFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeFournisseurPayload>
          }
          findFirst: {
            args: Prisma.LigneCommandeFournisseurFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeFournisseurPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LigneCommandeFournisseurFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeFournisseurPayload>
          }
          findMany: {
            args: Prisma.LigneCommandeFournisseurFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeFournisseurPayload>[]
          }
          create: {
            args: Prisma.LigneCommandeFournisseurCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeFournisseurPayload>
          }
          createMany: {
            args: Prisma.LigneCommandeFournisseurCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LigneCommandeFournisseurCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeFournisseurPayload>[]
          }
          delete: {
            args: Prisma.LigneCommandeFournisseurDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeFournisseurPayload>
          }
          update: {
            args: Prisma.LigneCommandeFournisseurUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeFournisseurPayload>
          }
          deleteMany: {
            args: Prisma.LigneCommandeFournisseurDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LigneCommandeFournisseurUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LigneCommandeFournisseurUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeFournisseurPayload>[]
          }
          upsert: {
            args: Prisma.LigneCommandeFournisseurUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeFournisseurPayload>
          }
          aggregate: {
            args: Prisma.LigneCommandeFournisseurAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLigneCommandeFournisseur>
          }
          groupBy: {
            args: Prisma.LigneCommandeFournisseurGroupByArgs<ExtArgs>
            result: $Utils.Optional<LigneCommandeFournisseurGroupByOutputType>[]
          }
          count: {
            args: Prisma.LigneCommandeFournisseurCountArgs<ExtArgs>
            result: $Utils.Optional<LigneCommandeFournisseurCountAggregateOutputType> | number
          }
        }
      }
      CommandeClient: {
        payload: Prisma.$CommandeClientPayload<ExtArgs>
        fields: Prisma.CommandeClientFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CommandeClientFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeClientPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CommandeClientFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeClientPayload>
          }
          findFirst: {
            args: Prisma.CommandeClientFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeClientPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CommandeClientFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeClientPayload>
          }
          findMany: {
            args: Prisma.CommandeClientFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeClientPayload>[]
          }
          create: {
            args: Prisma.CommandeClientCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeClientPayload>
          }
          createMany: {
            args: Prisma.CommandeClientCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CommandeClientCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeClientPayload>[]
          }
          delete: {
            args: Prisma.CommandeClientDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeClientPayload>
          }
          update: {
            args: Prisma.CommandeClientUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeClientPayload>
          }
          deleteMany: {
            args: Prisma.CommandeClientDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CommandeClientUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CommandeClientUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeClientPayload>[]
          }
          upsert: {
            args: Prisma.CommandeClientUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommandeClientPayload>
          }
          aggregate: {
            args: Prisma.CommandeClientAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCommandeClient>
          }
          groupBy: {
            args: Prisma.CommandeClientGroupByArgs<ExtArgs>
            result: $Utils.Optional<CommandeClientGroupByOutputType>[]
          }
          count: {
            args: Prisma.CommandeClientCountArgs<ExtArgs>
            result: $Utils.Optional<CommandeClientCountAggregateOutputType> | number
          }
        }
      }
      LigneCommandeClient: {
        payload: Prisma.$LigneCommandeClientPayload<ExtArgs>
        fields: Prisma.LigneCommandeClientFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LigneCommandeClientFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeClientPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LigneCommandeClientFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeClientPayload>
          }
          findFirst: {
            args: Prisma.LigneCommandeClientFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeClientPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LigneCommandeClientFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeClientPayload>
          }
          findMany: {
            args: Prisma.LigneCommandeClientFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeClientPayload>[]
          }
          create: {
            args: Prisma.LigneCommandeClientCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeClientPayload>
          }
          createMany: {
            args: Prisma.LigneCommandeClientCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LigneCommandeClientCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeClientPayload>[]
          }
          delete: {
            args: Prisma.LigneCommandeClientDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeClientPayload>
          }
          update: {
            args: Prisma.LigneCommandeClientUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeClientPayload>
          }
          deleteMany: {
            args: Prisma.LigneCommandeClientDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LigneCommandeClientUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LigneCommandeClientUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeClientPayload>[]
          }
          upsert: {
            args: Prisma.LigneCommandeClientUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LigneCommandeClientPayload>
          }
          aggregate: {
            args: Prisma.LigneCommandeClientAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLigneCommandeClient>
          }
          groupBy: {
            args: Prisma.LigneCommandeClientGroupByArgs<ExtArgs>
            result: $Utils.Optional<LigneCommandeClientGroupByOutputType>[]
          }
          count: {
            args: Prisma.LigneCommandeClientCountArgs<ExtArgs>
            result: $Utils.Optional<LigneCommandeClientCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    famille?: FamilleOmit
    maison?: MaisonOmit
    fournisseur?: FournisseurOmit
    client?: ClientOmit
    article?: ArticleOmit
    mouvementStock?: MouvementStockOmit
    commandeFournisseur?: CommandeFournisseurOmit
    ligneCommandeFournisseur?: LigneCommandeFournisseurOmit
    commandeClient?: CommandeClientOmit
    ligneCommandeClient?: LigneCommandeClientOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type FamilleCountOutputType
   */

  export type FamilleCountOutputType = {
    articles: number
  }

  export type FamilleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    articles?: boolean | FamilleCountOutputTypeCountArticlesArgs
  }

  // Custom InputTypes
  /**
   * FamilleCountOutputType without action
   */
  export type FamilleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FamilleCountOutputType
     */
    select?: FamilleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FamilleCountOutputType without action
   */
  export type FamilleCountOutputTypeCountArticlesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArticleWhereInput
  }


  /**
   * Count Type MaisonCountOutputType
   */

  export type MaisonCountOutputType = {
    articles: number
  }

  export type MaisonCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    articles?: boolean | MaisonCountOutputTypeCountArticlesArgs
  }

  // Custom InputTypes
  /**
   * MaisonCountOutputType without action
   */
  export type MaisonCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaisonCountOutputType
     */
    select?: MaisonCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MaisonCountOutputType without action
   */
  export type MaisonCountOutputTypeCountArticlesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArticleWhereInput
  }


  /**
   * Count Type FournisseurCountOutputType
   */

  export type FournisseurCountOutputType = {
    commandes: number
    articles: number
  }

  export type FournisseurCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    commandes?: boolean | FournisseurCountOutputTypeCountCommandesArgs
    articles?: boolean | FournisseurCountOutputTypeCountArticlesArgs
  }

  // Custom InputTypes
  /**
   * FournisseurCountOutputType without action
   */
  export type FournisseurCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FournisseurCountOutputType
     */
    select?: FournisseurCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FournisseurCountOutputType without action
   */
  export type FournisseurCountOutputTypeCountCommandesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommandeFournisseurWhereInput
  }

  /**
   * FournisseurCountOutputType without action
   */
  export type FournisseurCountOutputTypeCountArticlesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArticleWhereInput
  }


  /**
   * Count Type ClientCountOutputType
   */

  export type ClientCountOutputType = {
    commandes: number
  }

  export type ClientCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    commandes?: boolean | ClientCountOutputTypeCountCommandesArgs
  }

  // Custom InputTypes
  /**
   * ClientCountOutputType without action
   */
  export type ClientCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClientCountOutputType
     */
    select?: ClientCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ClientCountOutputType without action
   */
  export type ClientCountOutputTypeCountCommandesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommandeClientWhereInput
  }


  /**
   * Count Type ArticleCountOutputType
   */

  export type ArticleCountOutputType = {
    mouvements: number
    lignesCmdFourn: number
    lignesCmdClient: number
  }

  export type ArticleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mouvements?: boolean | ArticleCountOutputTypeCountMouvementsArgs
    lignesCmdFourn?: boolean | ArticleCountOutputTypeCountLignesCmdFournArgs
    lignesCmdClient?: boolean | ArticleCountOutputTypeCountLignesCmdClientArgs
  }

  // Custom InputTypes
  /**
   * ArticleCountOutputType without action
   */
  export type ArticleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArticleCountOutputType
     */
    select?: ArticleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ArticleCountOutputType without action
   */
  export type ArticleCountOutputTypeCountMouvementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MouvementStockWhereInput
  }

  /**
   * ArticleCountOutputType without action
   */
  export type ArticleCountOutputTypeCountLignesCmdFournArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LigneCommandeFournisseurWhereInput
  }

  /**
   * ArticleCountOutputType without action
   */
  export type ArticleCountOutputTypeCountLignesCmdClientArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LigneCommandeClientWhereInput
  }


  /**
   * Count Type CommandeFournisseurCountOutputType
   */

  export type CommandeFournisseurCountOutputType = {
    lignes: number
  }

  export type CommandeFournisseurCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lignes?: boolean | CommandeFournisseurCountOutputTypeCountLignesArgs
  }

  // Custom InputTypes
  /**
   * CommandeFournisseurCountOutputType without action
   */
  export type CommandeFournisseurCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeFournisseurCountOutputType
     */
    select?: CommandeFournisseurCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CommandeFournisseurCountOutputType without action
   */
  export type CommandeFournisseurCountOutputTypeCountLignesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LigneCommandeFournisseurWhereInput
  }


  /**
   * Count Type CommandeClientCountOutputType
   */

  export type CommandeClientCountOutputType = {
    lignes: number
  }

  export type CommandeClientCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    lignes?: boolean | CommandeClientCountOutputTypeCountLignesArgs
  }

  // Custom InputTypes
  /**
   * CommandeClientCountOutputType without action
   */
  export type CommandeClientCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeClientCountOutputType
     */
    select?: CommandeClientCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CommandeClientCountOutputType without action
   */
  export type CommandeClientCountOutputTypeCountLignesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LigneCommandeClientWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Famille
   */

  export type AggregateFamille = {
    _count: FamilleCountAggregateOutputType | null
    _min: FamilleMinAggregateOutputType | null
    _max: FamilleMaxAggregateOutputType | null
  }

  export type FamilleMinAggregateOutputType = {
    id: string | null
    nom: string | null
    type: $Enums.FamilleType | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FamilleMaxAggregateOutputType = {
    id: string | null
    nom: string | null
    type: $Enums.FamilleType | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FamilleCountAggregateOutputType = {
    id: number
    nom: number
    type: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type FamilleMinAggregateInputType = {
    id?: true
    nom?: true
    type?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FamilleMaxAggregateInputType = {
    id?: true
    nom?: true
    type?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FamilleCountAggregateInputType = {
    id?: true
    nom?: true
    type?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type FamilleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Famille to aggregate.
     */
    where?: FamilleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Familles to fetch.
     */
    orderBy?: FamilleOrderByWithRelationInput | FamilleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FamilleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Familles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Familles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Familles
    **/
    _count?: true | FamilleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FamilleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FamilleMaxAggregateInputType
  }

  export type GetFamilleAggregateType<T extends FamilleAggregateArgs> = {
        [P in keyof T & keyof AggregateFamille]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFamille[P]>
      : GetScalarType<T[P], AggregateFamille[P]>
  }




  export type FamilleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FamilleWhereInput
    orderBy?: FamilleOrderByWithAggregationInput | FamilleOrderByWithAggregationInput[]
    by: FamilleScalarFieldEnum[] | FamilleScalarFieldEnum
    having?: FamilleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FamilleCountAggregateInputType | true
    _min?: FamilleMinAggregateInputType
    _max?: FamilleMaxAggregateInputType
  }

  export type FamilleGroupByOutputType = {
    id: string
    nom: string
    type: $Enums.FamilleType | null
    createdAt: Date
    updatedAt: Date
    _count: FamilleCountAggregateOutputType | null
    _min: FamilleMinAggregateOutputType | null
    _max: FamilleMaxAggregateOutputType | null
  }

  type GetFamilleGroupByPayload<T extends FamilleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FamilleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FamilleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FamilleGroupByOutputType[P]>
            : GetScalarType<T[P], FamilleGroupByOutputType[P]>
        }
      >
    >


  export type FamilleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    type?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    articles?: boolean | Famille$articlesArgs<ExtArgs>
    _count?: boolean | FamilleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["famille"]>

  export type FamilleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    type?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["famille"]>

  export type FamilleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    type?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["famille"]>

  export type FamilleSelectScalar = {
    id?: boolean
    nom?: boolean
    type?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type FamilleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nom" | "type" | "createdAt" | "updatedAt", ExtArgs["result"]["famille"]>
  export type FamilleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    articles?: boolean | Famille$articlesArgs<ExtArgs>
    _count?: boolean | FamilleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type FamilleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type FamilleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $FamillePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Famille"
    objects: {
      articles: Prisma.$ArticlePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nom: string
      type: $Enums.FamilleType | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["famille"]>
    composites: {}
  }

  type FamilleGetPayload<S extends boolean | null | undefined | FamilleDefaultArgs> = $Result.GetResult<Prisma.$FamillePayload, S>

  type FamilleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FamilleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FamilleCountAggregateInputType | true
    }

  export interface FamilleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Famille'], meta: { name: 'Famille' } }
    /**
     * Find zero or one Famille that matches the filter.
     * @param {FamilleFindUniqueArgs} args - Arguments to find a Famille
     * @example
     * // Get one Famille
     * const famille = await prisma.famille.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FamilleFindUniqueArgs>(args: SelectSubset<T, FamilleFindUniqueArgs<ExtArgs>>): Prisma__FamilleClient<$Result.GetResult<Prisma.$FamillePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Famille that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FamilleFindUniqueOrThrowArgs} args - Arguments to find a Famille
     * @example
     * // Get one Famille
     * const famille = await prisma.famille.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FamilleFindUniqueOrThrowArgs>(args: SelectSubset<T, FamilleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FamilleClient<$Result.GetResult<Prisma.$FamillePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Famille that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FamilleFindFirstArgs} args - Arguments to find a Famille
     * @example
     * // Get one Famille
     * const famille = await prisma.famille.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FamilleFindFirstArgs>(args?: SelectSubset<T, FamilleFindFirstArgs<ExtArgs>>): Prisma__FamilleClient<$Result.GetResult<Prisma.$FamillePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Famille that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FamilleFindFirstOrThrowArgs} args - Arguments to find a Famille
     * @example
     * // Get one Famille
     * const famille = await prisma.famille.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FamilleFindFirstOrThrowArgs>(args?: SelectSubset<T, FamilleFindFirstOrThrowArgs<ExtArgs>>): Prisma__FamilleClient<$Result.GetResult<Prisma.$FamillePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Familles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FamilleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Familles
     * const familles = await prisma.famille.findMany()
     * 
     * // Get first 10 Familles
     * const familles = await prisma.famille.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const familleWithIdOnly = await prisma.famille.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FamilleFindManyArgs>(args?: SelectSubset<T, FamilleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FamillePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Famille.
     * @param {FamilleCreateArgs} args - Arguments to create a Famille.
     * @example
     * // Create one Famille
     * const Famille = await prisma.famille.create({
     *   data: {
     *     // ... data to create a Famille
     *   }
     * })
     * 
     */
    create<T extends FamilleCreateArgs>(args: SelectSubset<T, FamilleCreateArgs<ExtArgs>>): Prisma__FamilleClient<$Result.GetResult<Prisma.$FamillePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Familles.
     * @param {FamilleCreateManyArgs} args - Arguments to create many Familles.
     * @example
     * // Create many Familles
     * const famille = await prisma.famille.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FamilleCreateManyArgs>(args?: SelectSubset<T, FamilleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Familles and returns the data saved in the database.
     * @param {FamilleCreateManyAndReturnArgs} args - Arguments to create many Familles.
     * @example
     * // Create many Familles
     * const famille = await prisma.famille.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Familles and only return the `id`
     * const familleWithIdOnly = await prisma.famille.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FamilleCreateManyAndReturnArgs>(args?: SelectSubset<T, FamilleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FamillePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Famille.
     * @param {FamilleDeleteArgs} args - Arguments to delete one Famille.
     * @example
     * // Delete one Famille
     * const Famille = await prisma.famille.delete({
     *   where: {
     *     // ... filter to delete one Famille
     *   }
     * })
     * 
     */
    delete<T extends FamilleDeleteArgs>(args: SelectSubset<T, FamilleDeleteArgs<ExtArgs>>): Prisma__FamilleClient<$Result.GetResult<Prisma.$FamillePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Famille.
     * @param {FamilleUpdateArgs} args - Arguments to update one Famille.
     * @example
     * // Update one Famille
     * const famille = await prisma.famille.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FamilleUpdateArgs>(args: SelectSubset<T, FamilleUpdateArgs<ExtArgs>>): Prisma__FamilleClient<$Result.GetResult<Prisma.$FamillePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Familles.
     * @param {FamilleDeleteManyArgs} args - Arguments to filter Familles to delete.
     * @example
     * // Delete a few Familles
     * const { count } = await prisma.famille.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FamilleDeleteManyArgs>(args?: SelectSubset<T, FamilleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Familles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FamilleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Familles
     * const famille = await prisma.famille.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FamilleUpdateManyArgs>(args: SelectSubset<T, FamilleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Familles and returns the data updated in the database.
     * @param {FamilleUpdateManyAndReturnArgs} args - Arguments to update many Familles.
     * @example
     * // Update many Familles
     * const famille = await prisma.famille.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Familles and only return the `id`
     * const familleWithIdOnly = await prisma.famille.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FamilleUpdateManyAndReturnArgs>(args: SelectSubset<T, FamilleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FamillePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Famille.
     * @param {FamilleUpsertArgs} args - Arguments to update or create a Famille.
     * @example
     * // Update or create a Famille
     * const famille = await prisma.famille.upsert({
     *   create: {
     *     // ... data to create a Famille
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Famille we want to update
     *   }
     * })
     */
    upsert<T extends FamilleUpsertArgs>(args: SelectSubset<T, FamilleUpsertArgs<ExtArgs>>): Prisma__FamilleClient<$Result.GetResult<Prisma.$FamillePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Familles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FamilleCountArgs} args - Arguments to filter Familles to count.
     * @example
     * // Count the number of Familles
     * const count = await prisma.famille.count({
     *   where: {
     *     // ... the filter for the Familles we want to count
     *   }
     * })
    **/
    count<T extends FamilleCountArgs>(
      args?: Subset<T, FamilleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FamilleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Famille.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FamilleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FamilleAggregateArgs>(args: Subset<T, FamilleAggregateArgs>): Prisma.PrismaPromise<GetFamilleAggregateType<T>>

    /**
     * Group by Famille.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FamilleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FamilleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FamilleGroupByArgs['orderBy'] }
        : { orderBy?: FamilleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FamilleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFamilleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Famille model
   */
  readonly fields: FamilleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Famille.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FamilleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    articles<T extends Famille$articlesArgs<ExtArgs> = {}>(args?: Subset<T, Famille$articlesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Famille model
   */
  interface FamilleFieldRefs {
    readonly id: FieldRef<"Famille", 'String'>
    readonly nom: FieldRef<"Famille", 'String'>
    readonly type: FieldRef<"Famille", 'FamilleType'>
    readonly createdAt: FieldRef<"Famille", 'DateTime'>
    readonly updatedAt: FieldRef<"Famille", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Famille findUnique
   */
  export type FamilleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Famille
     */
    select?: FamilleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Famille
     */
    omit?: FamilleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FamilleInclude<ExtArgs> | null
    /**
     * Filter, which Famille to fetch.
     */
    where: FamilleWhereUniqueInput
  }

  /**
   * Famille findUniqueOrThrow
   */
  export type FamilleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Famille
     */
    select?: FamilleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Famille
     */
    omit?: FamilleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FamilleInclude<ExtArgs> | null
    /**
     * Filter, which Famille to fetch.
     */
    where: FamilleWhereUniqueInput
  }

  /**
   * Famille findFirst
   */
  export type FamilleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Famille
     */
    select?: FamilleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Famille
     */
    omit?: FamilleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FamilleInclude<ExtArgs> | null
    /**
     * Filter, which Famille to fetch.
     */
    where?: FamilleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Familles to fetch.
     */
    orderBy?: FamilleOrderByWithRelationInput | FamilleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Familles.
     */
    cursor?: FamilleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Familles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Familles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Familles.
     */
    distinct?: FamilleScalarFieldEnum | FamilleScalarFieldEnum[]
  }

  /**
   * Famille findFirstOrThrow
   */
  export type FamilleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Famille
     */
    select?: FamilleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Famille
     */
    omit?: FamilleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FamilleInclude<ExtArgs> | null
    /**
     * Filter, which Famille to fetch.
     */
    where?: FamilleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Familles to fetch.
     */
    orderBy?: FamilleOrderByWithRelationInput | FamilleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Familles.
     */
    cursor?: FamilleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Familles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Familles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Familles.
     */
    distinct?: FamilleScalarFieldEnum | FamilleScalarFieldEnum[]
  }

  /**
   * Famille findMany
   */
  export type FamilleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Famille
     */
    select?: FamilleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Famille
     */
    omit?: FamilleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FamilleInclude<ExtArgs> | null
    /**
     * Filter, which Familles to fetch.
     */
    where?: FamilleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Familles to fetch.
     */
    orderBy?: FamilleOrderByWithRelationInput | FamilleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Familles.
     */
    cursor?: FamilleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Familles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Familles.
     */
    skip?: number
    distinct?: FamilleScalarFieldEnum | FamilleScalarFieldEnum[]
  }

  /**
   * Famille create
   */
  export type FamilleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Famille
     */
    select?: FamilleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Famille
     */
    omit?: FamilleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FamilleInclude<ExtArgs> | null
    /**
     * The data needed to create a Famille.
     */
    data: XOR<FamilleCreateInput, FamilleUncheckedCreateInput>
  }

  /**
   * Famille createMany
   */
  export type FamilleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Familles.
     */
    data: FamilleCreateManyInput | FamilleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Famille createManyAndReturn
   */
  export type FamilleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Famille
     */
    select?: FamilleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Famille
     */
    omit?: FamilleOmit<ExtArgs> | null
    /**
     * The data used to create many Familles.
     */
    data: FamilleCreateManyInput | FamilleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Famille update
   */
  export type FamilleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Famille
     */
    select?: FamilleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Famille
     */
    omit?: FamilleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FamilleInclude<ExtArgs> | null
    /**
     * The data needed to update a Famille.
     */
    data: XOR<FamilleUpdateInput, FamilleUncheckedUpdateInput>
    /**
     * Choose, which Famille to update.
     */
    where: FamilleWhereUniqueInput
  }

  /**
   * Famille updateMany
   */
  export type FamilleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Familles.
     */
    data: XOR<FamilleUpdateManyMutationInput, FamilleUncheckedUpdateManyInput>
    /**
     * Filter which Familles to update
     */
    where?: FamilleWhereInput
    /**
     * Limit how many Familles to update.
     */
    limit?: number
  }

  /**
   * Famille updateManyAndReturn
   */
  export type FamilleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Famille
     */
    select?: FamilleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Famille
     */
    omit?: FamilleOmit<ExtArgs> | null
    /**
     * The data used to update Familles.
     */
    data: XOR<FamilleUpdateManyMutationInput, FamilleUncheckedUpdateManyInput>
    /**
     * Filter which Familles to update
     */
    where?: FamilleWhereInput
    /**
     * Limit how many Familles to update.
     */
    limit?: number
  }

  /**
   * Famille upsert
   */
  export type FamilleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Famille
     */
    select?: FamilleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Famille
     */
    omit?: FamilleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FamilleInclude<ExtArgs> | null
    /**
     * The filter to search for the Famille to update in case it exists.
     */
    where: FamilleWhereUniqueInput
    /**
     * In case the Famille found by the `where` argument doesn't exist, create a new Famille with this data.
     */
    create: XOR<FamilleCreateInput, FamilleUncheckedCreateInput>
    /**
     * In case the Famille was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FamilleUpdateInput, FamilleUncheckedUpdateInput>
  }

  /**
   * Famille delete
   */
  export type FamilleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Famille
     */
    select?: FamilleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Famille
     */
    omit?: FamilleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FamilleInclude<ExtArgs> | null
    /**
     * Filter which Famille to delete.
     */
    where: FamilleWhereUniqueInput
  }

  /**
   * Famille deleteMany
   */
  export type FamilleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Familles to delete
     */
    where?: FamilleWhereInput
    /**
     * Limit how many Familles to delete.
     */
    limit?: number
  }

  /**
   * Famille.articles
   */
  export type Famille$articlesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: ArticleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Article
     */
    omit?: ArticleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticleInclude<ExtArgs> | null
    where?: ArticleWhereInput
    orderBy?: ArticleOrderByWithRelationInput | ArticleOrderByWithRelationInput[]
    cursor?: ArticleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArticleScalarFieldEnum | ArticleScalarFieldEnum[]
  }

  /**
   * Famille without action
   */
  export type FamilleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Famille
     */
    select?: FamilleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Famille
     */
    omit?: FamilleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FamilleInclude<ExtArgs> | null
  }


  /**
   * Model Maison
   */

  export type AggregateMaison = {
    _count: MaisonCountAggregateOutputType | null
    _min: MaisonMinAggregateOutputType | null
    _max: MaisonMaxAggregateOutputType | null
  }

  export type MaisonMinAggregateOutputType = {
    id: string | null
    nom: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MaisonMaxAggregateOutputType = {
    id: string | null
    nom: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MaisonCountAggregateOutputType = {
    id: number
    nom: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MaisonMinAggregateInputType = {
    id?: true
    nom?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MaisonMaxAggregateInputType = {
    id?: true
    nom?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MaisonCountAggregateInputType = {
    id?: true
    nom?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MaisonAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Maison to aggregate.
     */
    where?: MaisonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Maisons to fetch.
     */
    orderBy?: MaisonOrderByWithRelationInput | MaisonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MaisonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Maisons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Maisons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Maisons
    **/
    _count?: true | MaisonCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MaisonMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MaisonMaxAggregateInputType
  }

  export type GetMaisonAggregateType<T extends MaisonAggregateArgs> = {
        [P in keyof T & keyof AggregateMaison]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMaison[P]>
      : GetScalarType<T[P], AggregateMaison[P]>
  }




  export type MaisonGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MaisonWhereInput
    orderBy?: MaisonOrderByWithAggregationInput | MaisonOrderByWithAggregationInput[]
    by: MaisonScalarFieldEnum[] | MaisonScalarFieldEnum
    having?: MaisonScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MaisonCountAggregateInputType | true
    _min?: MaisonMinAggregateInputType
    _max?: MaisonMaxAggregateInputType
  }

  export type MaisonGroupByOutputType = {
    id: string
    nom: string
    createdAt: Date
    updatedAt: Date
    _count: MaisonCountAggregateOutputType | null
    _min: MaisonMinAggregateOutputType | null
    _max: MaisonMaxAggregateOutputType | null
  }

  type GetMaisonGroupByPayload<T extends MaisonGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MaisonGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MaisonGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MaisonGroupByOutputType[P]>
            : GetScalarType<T[P], MaisonGroupByOutputType[P]>
        }
      >
    >


  export type MaisonSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    articles?: boolean | Maison$articlesArgs<ExtArgs>
    _count?: boolean | MaisonCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["maison"]>

  export type MaisonSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["maison"]>

  export type MaisonSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["maison"]>

  export type MaisonSelectScalar = {
    id?: boolean
    nom?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type MaisonOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nom" | "createdAt" | "updatedAt", ExtArgs["result"]["maison"]>
  export type MaisonInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    articles?: boolean | Maison$articlesArgs<ExtArgs>
    _count?: boolean | MaisonCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MaisonIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type MaisonIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $MaisonPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Maison"
    objects: {
      articles: Prisma.$ArticlePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nom: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["maison"]>
    composites: {}
  }

  type MaisonGetPayload<S extends boolean | null | undefined | MaisonDefaultArgs> = $Result.GetResult<Prisma.$MaisonPayload, S>

  type MaisonCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MaisonFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MaisonCountAggregateInputType | true
    }

  export interface MaisonDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Maison'], meta: { name: 'Maison' } }
    /**
     * Find zero or one Maison that matches the filter.
     * @param {MaisonFindUniqueArgs} args - Arguments to find a Maison
     * @example
     * // Get one Maison
     * const maison = await prisma.maison.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MaisonFindUniqueArgs>(args: SelectSubset<T, MaisonFindUniqueArgs<ExtArgs>>): Prisma__MaisonClient<$Result.GetResult<Prisma.$MaisonPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Maison that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MaisonFindUniqueOrThrowArgs} args - Arguments to find a Maison
     * @example
     * // Get one Maison
     * const maison = await prisma.maison.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MaisonFindUniqueOrThrowArgs>(args: SelectSubset<T, MaisonFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MaisonClient<$Result.GetResult<Prisma.$MaisonPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Maison that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaisonFindFirstArgs} args - Arguments to find a Maison
     * @example
     * // Get one Maison
     * const maison = await prisma.maison.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MaisonFindFirstArgs>(args?: SelectSubset<T, MaisonFindFirstArgs<ExtArgs>>): Prisma__MaisonClient<$Result.GetResult<Prisma.$MaisonPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Maison that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaisonFindFirstOrThrowArgs} args - Arguments to find a Maison
     * @example
     * // Get one Maison
     * const maison = await prisma.maison.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MaisonFindFirstOrThrowArgs>(args?: SelectSubset<T, MaisonFindFirstOrThrowArgs<ExtArgs>>): Prisma__MaisonClient<$Result.GetResult<Prisma.$MaisonPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Maisons that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaisonFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Maisons
     * const maisons = await prisma.maison.findMany()
     * 
     * // Get first 10 Maisons
     * const maisons = await prisma.maison.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const maisonWithIdOnly = await prisma.maison.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MaisonFindManyArgs>(args?: SelectSubset<T, MaisonFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaisonPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Maison.
     * @param {MaisonCreateArgs} args - Arguments to create a Maison.
     * @example
     * // Create one Maison
     * const Maison = await prisma.maison.create({
     *   data: {
     *     // ... data to create a Maison
     *   }
     * })
     * 
     */
    create<T extends MaisonCreateArgs>(args: SelectSubset<T, MaisonCreateArgs<ExtArgs>>): Prisma__MaisonClient<$Result.GetResult<Prisma.$MaisonPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Maisons.
     * @param {MaisonCreateManyArgs} args - Arguments to create many Maisons.
     * @example
     * // Create many Maisons
     * const maison = await prisma.maison.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MaisonCreateManyArgs>(args?: SelectSubset<T, MaisonCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Maisons and returns the data saved in the database.
     * @param {MaisonCreateManyAndReturnArgs} args - Arguments to create many Maisons.
     * @example
     * // Create many Maisons
     * const maison = await prisma.maison.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Maisons and only return the `id`
     * const maisonWithIdOnly = await prisma.maison.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MaisonCreateManyAndReturnArgs>(args?: SelectSubset<T, MaisonCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaisonPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Maison.
     * @param {MaisonDeleteArgs} args - Arguments to delete one Maison.
     * @example
     * // Delete one Maison
     * const Maison = await prisma.maison.delete({
     *   where: {
     *     // ... filter to delete one Maison
     *   }
     * })
     * 
     */
    delete<T extends MaisonDeleteArgs>(args: SelectSubset<T, MaisonDeleteArgs<ExtArgs>>): Prisma__MaisonClient<$Result.GetResult<Prisma.$MaisonPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Maison.
     * @param {MaisonUpdateArgs} args - Arguments to update one Maison.
     * @example
     * // Update one Maison
     * const maison = await prisma.maison.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MaisonUpdateArgs>(args: SelectSubset<T, MaisonUpdateArgs<ExtArgs>>): Prisma__MaisonClient<$Result.GetResult<Prisma.$MaisonPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Maisons.
     * @param {MaisonDeleteManyArgs} args - Arguments to filter Maisons to delete.
     * @example
     * // Delete a few Maisons
     * const { count } = await prisma.maison.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MaisonDeleteManyArgs>(args?: SelectSubset<T, MaisonDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Maisons.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaisonUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Maisons
     * const maison = await prisma.maison.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MaisonUpdateManyArgs>(args: SelectSubset<T, MaisonUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Maisons and returns the data updated in the database.
     * @param {MaisonUpdateManyAndReturnArgs} args - Arguments to update many Maisons.
     * @example
     * // Update many Maisons
     * const maison = await prisma.maison.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Maisons and only return the `id`
     * const maisonWithIdOnly = await prisma.maison.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MaisonUpdateManyAndReturnArgs>(args: SelectSubset<T, MaisonUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaisonPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Maison.
     * @param {MaisonUpsertArgs} args - Arguments to update or create a Maison.
     * @example
     * // Update or create a Maison
     * const maison = await prisma.maison.upsert({
     *   create: {
     *     // ... data to create a Maison
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Maison we want to update
     *   }
     * })
     */
    upsert<T extends MaisonUpsertArgs>(args: SelectSubset<T, MaisonUpsertArgs<ExtArgs>>): Prisma__MaisonClient<$Result.GetResult<Prisma.$MaisonPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Maisons.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaisonCountArgs} args - Arguments to filter Maisons to count.
     * @example
     * // Count the number of Maisons
     * const count = await prisma.maison.count({
     *   where: {
     *     // ... the filter for the Maisons we want to count
     *   }
     * })
    **/
    count<T extends MaisonCountArgs>(
      args?: Subset<T, MaisonCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MaisonCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Maison.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaisonAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MaisonAggregateArgs>(args: Subset<T, MaisonAggregateArgs>): Prisma.PrismaPromise<GetMaisonAggregateType<T>>

    /**
     * Group by Maison.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaisonGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MaisonGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MaisonGroupByArgs['orderBy'] }
        : { orderBy?: MaisonGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MaisonGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMaisonGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Maison model
   */
  readonly fields: MaisonFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Maison.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MaisonClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    articles<T extends Maison$articlesArgs<ExtArgs> = {}>(args?: Subset<T, Maison$articlesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Maison model
   */
  interface MaisonFieldRefs {
    readonly id: FieldRef<"Maison", 'String'>
    readonly nom: FieldRef<"Maison", 'String'>
    readonly createdAt: FieldRef<"Maison", 'DateTime'>
    readonly updatedAt: FieldRef<"Maison", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Maison findUnique
   */
  export type MaisonFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Maison
     */
    select?: MaisonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Maison
     */
    omit?: MaisonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaisonInclude<ExtArgs> | null
    /**
     * Filter, which Maison to fetch.
     */
    where: MaisonWhereUniqueInput
  }

  /**
   * Maison findUniqueOrThrow
   */
  export type MaisonFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Maison
     */
    select?: MaisonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Maison
     */
    omit?: MaisonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaisonInclude<ExtArgs> | null
    /**
     * Filter, which Maison to fetch.
     */
    where: MaisonWhereUniqueInput
  }

  /**
   * Maison findFirst
   */
  export type MaisonFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Maison
     */
    select?: MaisonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Maison
     */
    omit?: MaisonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaisonInclude<ExtArgs> | null
    /**
     * Filter, which Maison to fetch.
     */
    where?: MaisonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Maisons to fetch.
     */
    orderBy?: MaisonOrderByWithRelationInput | MaisonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Maisons.
     */
    cursor?: MaisonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Maisons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Maisons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Maisons.
     */
    distinct?: MaisonScalarFieldEnum | MaisonScalarFieldEnum[]
  }

  /**
   * Maison findFirstOrThrow
   */
  export type MaisonFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Maison
     */
    select?: MaisonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Maison
     */
    omit?: MaisonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaisonInclude<ExtArgs> | null
    /**
     * Filter, which Maison to fetch.
     */
    where?: MaisonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Maisons to fetch.
     */
    orderBy?: MaisonOrderByWithRelationInput | MaisonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Maisons.
     */
    cursor?: MaisonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Maisons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Maisons.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Maisons.
     */
    distinct?: MaisonScalarFieldEnum | MaisonScalarFieldEnum[]
  }

  /**
   * Maison findMany
   */
  export type MaisonFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Maison
     */
    select?: MaisonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Maison
     */
    omit?: MaisonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaisonInclude<ExtArgs> | null
    /**
     * Filter, which Maisons to fetch.
     */
    where?: MaisonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Maisons to fetch.
     */
    orderBy?: MaisonOrderByWithRelationInput | MaisonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Maisons.
     */
    cursor?: MaisonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Maisons from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Maisons.
     */
    skip?: number
    distinct?: MaisonScalarFieldEnum | MaisonScalarFieldEnum[]
  }

  /**
   * Maison create
   */
  export type MaisonCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Maison
     */
    select?: MaisonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Maison
     */
    omit?: MaisonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaisonInclude<ExtArgs> | null
    /**
     * The data needed to create a Maison.
     */
    data: XOR<MaisonCreateInput, MaisonUncheckedCreateInput>
  }

  /**
   * Maison createMany
   */
  export type MaisonCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Maisons.
     */
    data: MaisonCreateManyInput | MaisonCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Maison createManyAndReturn
   */
  export type MaisonCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Maison
     */
    select?: MaisonSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Maison
     */
    omit?: MaisonOmit<ExtArgs> | null
    /**
     * The data used to create many Maisons.
     */
    data: MaisonCreateManyInput | MaisonCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Maison update
   */
  export type MaisonUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Maison
     */
    select?: MaisonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Maison
     */
    omit?: MaisonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaisonInclude<ExtArgs> | null
    /**
     * The data needed to update a Maison.
     */
    data: XOR<MaisonUpdateInput, MaisonUncheckedUpdateInput>
    /**
     * Choose, which Maison to update.
     */
    where: MaisonWhereUniqueInput
  }

  /**
   * Maison updateMany
   */
  export type MaisonUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Maisons.
     */
    data: XOR<MaisonUpdateManyMutationInput, MaisonUncheckedUpdateManyInput>
    /**
     * Filter which Maisons to update
     */
    where?: MaisonWhereInput
    /**
     * Limit how many Maisons to update.
     */
    limit?: number
  }

  /**
   * Maison updateManyAndReturn
   */
  export type MaisonUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Maison
     */
    select?: MaisonSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Maison
     */
    omit?: MaisonOmit<ExtArgs> | null
    /**
     * The data used to update Maisons.
     */
    data: XOR<MaisonUpdateManyMutationInput, MaisonUncheckedUpdateManyInput>
    /**
     * Filter which Maisons to update
     */
    where?: MaisonWhereInput
    /**
     * Limit how many Maisons to update.
     */
    limit?: number
  }

  /**
   * Maison upsert
   */
  export type MaisonUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Maison
     */
    select?: MaisonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Maison
     */
    omit?: MaisonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaisonInclude<ExtArgs> | null
    /**
     * The filter to search for the Maison to update in case it exists.
     */
    where: MaisonWhereUniqueInput
    /**
     * In case the Maison found by the `where` argument doesn't exist, create a new Maison with this data.
     */
    create: XOR<MaisonCreateInput, MaisonUncheckedCreateInput>
    /**
     * In case the Maison was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MaisonUpdateInput, MaisonUncheckedUpdateInput>
  }

  /**
   * Maison delete
   */
  export type MaisonDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Maison
     */
    select?: MaisonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Maison
     */
    omit?: MaisonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaisonInclude<ExtArgs> | null
    /**
     * Filter which Maison to delete.
     */
    where: MaisonWhereUniqueInput
  }

  /**
   * Maison deleteMany
   */
  export type MaisonDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Maisons to delete
     */
    where?: MaisonWhereInput
    /**
     * Limit how many Maisons to delete.
     */
    limit?: number
  }

  /**
   * Maison.articles
   */
  export type Maison$articlesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: ArticleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Article
     */
    omit?: ArticleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticleInclude<ExtArgs> | null
    where?: ArticleWhereInput
    orderBy?: ArticleOrderByWithRelationInput | ArticleOrderByWithRelationInput[]
    cursor?: ArticleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArticleScalarFieldEnum | ArticleScalarFieldEnum[]
  }

  /**
   * Maison without action
   */
  export type MaisonDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Maison
     */
    select?: MaisonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Maison
     */
    omit?: MaisonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaisonInclude<ExtArgs> | null
  }


  /**
   * Model Fournisseur
   */

  export type AggregateFournisseur = {
    _count: FournisseurCountAggregateOutputType | null
    _min: FournisseurMinAggregateOutputType | null
    _max: FournisseurMaxAggregateOutputType | null
  }

  export type FournisseurMinAggregateOutputType = {
    id: string | null
    nom: string | null
    email: string | null
    telephone: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FournisseurMaxAggregateOutputType = {
    id: string | null
    nom: string | null
    email: string | null
    telephone: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FournisseurCountAggregateOutputType = {
    id: number
    nom: number
    email: number
    telephone: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type FournisseurMinAggregateInputType = {
    id?: true
    nom?: true
    email?: true
    telephone?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FournisseurMaxAggregateInputType = {
    id?: true
    nom?: true
    email?: true
    telephone?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FournisseurCountAggregateInputType = {
    id?: true
    nom?: true
    email?: true
    telephone?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type FournisseurAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Fournisseur to aggregate.
     */
    where?: FournisseurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fournisseurs to fetch.
     */
    orderBy?: FournisseurOrderByWithRelationInput | FournisseurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FournisseurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fournisseurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fournisseurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Fournisseurs
    **/
    _count?: true | FournisseurCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FournisseurMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FournisseurMaxAggregateInputType
  }

  export type GetFournisseurAggregateType<T extends FournisseurAggregateArgs> = {
        [P in keyof T & keyof AggregateFournisseur]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFournisseur[P]>
      : GetScalarType<T[P], AggregateFournisseur[P]>
  }




  export type FournisseurGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FournisseurWhereInput
    orderBy?: FournisseurOrderByWithAggregationInput | FournisseurOrderByWithAggregationInput[]
    by: FournisseurScalarFieldEnum[] | FournisseurScalarFieldEnum
    having?: FournisseurScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FournisseurCountAggregateInputType | true
    _min?: FournisseurMinAggregateInputType
    _max?: FournisseurMaxAggregateInputType
  }

  export type FournisseurGroupByOutputType = {
    id: string
    nom: string
    email: string | null
    telephone: string | null
    createdAt: Date
    updatedAt: Date
    _count: FournisseurCountAggregateOutputType | null
    _min: FournisseurMinAggregateOutputType | null
    _max: FournisseurMaxAggregateOutputType | null
  }

  type GetFournisseurGroupByPayload<T extends FournisseurGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FournisseurGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FournisseurGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FournisseurGroupByOutputType[P]>
            : GetScalarType<T[P], FournisseurGroupByOutputType[P]>
        }
      >
    >


  export type FournisseurSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    email?: boolean
    telephone?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    commandes?: boolean | Fournisseur$commandesArgs<ExtArgs>
    articles?: boolean | Fournisseur$articlesArgs<ExtArgs>
    _count?: boolean | FournisseurCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fournisseur"]>

  export type FournisseurSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    email?: boolean
    telephone?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["fournisseur"]>

  export type FournisseurSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    email?: boolean
    telephone?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["fournisseur"]>

  export type FournisseurSelectScalar = {
    id?: boolean
    nom?: boolean
    email?: boolean
    telephone?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type FournisseurOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nom" | "email" | "telephone" | "createdAt" | "updatedAt", ExtArgs["result"]["fournisseur"]>
  export type FournisseurInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    commandes?: boolean | Fournisseur$commandesArgs<ExtArgs>
    articles?: boolean | Fournisseur$articlesArgs<ExtArgs>
    _count?: boolean | FournisseurCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type FournisseurIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type FournisseurIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $FournisseurPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Fournisseur"
    objects: {
      commandes: Prisma.$CommandeFournisseurPayload<ExtArgs>[]
      articles: Prisma.$ArticlePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nom: string
      email: string | null
      telephone: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["fournisseur"]>
    composites: {}
  }

  type FournisseurGetPayload<S extends boolean | null | undefined | FournisseurDefaultArgs> = $Result.GetResult<Prisma.$FournisseurPayload, S>

  type FournisseurCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FournisseurFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FournisseurCountAggregateInputType | true
    }

  export interface FournisseurDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Fournisseur'], meta: { name: 'Fournisseur' } }
    /**
     * Find zero or one Fournisseur that matches the filter.
     * @param {FournisseurFindUniqueArgs} args - Arguments to find a Fournisseur
     * @example
     * // Get one Fournisseur
     * const fournisseur = await prisma.fournisseur.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FournisseurFindUniqueArgs>(args: SelectSubset<T, FournisseurFindUniqueArgs<ExtArgs>>): Prisma__FournisseurClient<$Result.GetResult<Prisma.$FournisseurPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Fournisseur that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FournisseurFindUniqueOrThrowArgs} args - Arguments to find a Fournisseur
     * @example
     * // Get one Fournisseur
     * const fournisseur = await prisma.fournisseur.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FournisseurFindUniqueOrThrowArgs>(args: SelectSubset<T, FournisseurFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FournisseurClient<$Result.GetResult<Prisma.$FournisseurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Fournisseur that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FournisseurFindFirstArgs} args - Arguments to find a Fournisseur
     * @example
     * // Get one Fournisseur
     * const fournisseur = await prisma.fournisseur.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FournisseurFindFirstArgs>(args?: SelectSubset<T, FournisseurFindFirstArgs<ExtArgs>>): Prisma__FournisseurClient<$Result.GetResult<Prisma.$FournisseurPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Fournisseur that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FournisseurFindFirstOrThrowArgs} args - Arguments to find a Fournisseur
     * @example
     * // Get one Fournisseur
     * const fournisseur = await prisma.fournisseur.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FournisseurFindFirstOrThrowArgs>(args?: SelectSubset<T, FournisseurFindFirstOrThrowArgs<ExtArgs>>): Prisma__FournisseurClient<$Result.GetResult<Prisma.$FournisseurPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Fournisseurs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FournisseurFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Fournisseurs
     * const fournisseurs = await prisma.fournisseur.findMany()
     * 
     * // Get first 10 Fournisseurs
     * const fournisseurs = await prisma.fournisseur.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fournisseurWithIdOnly = await prisma.fournisseur.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FournisseurFindManyArgs>(args?: SelectSubset<T, FournisseurFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FournisseurPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Fournisseur.
     * @param {FournisseurCreateArgs} args - Arguments to create a Fournisseur.
     * @example
     * // Create one Fournisseur
     * const Fournisseur = await prisma.fournisseur.create({
     *   data: {
     *     // ... data to create a Fournisseur
     *   }
     * })
     * 
     */
    create<T extends FournisseurCreateArgs>(args: SelectSubset<T, FournisseurCreateArgs<ExtArgs>>): Prisma__FournisseurClient<$Result.GetResult<Prisma.$FournisseurPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Fournisseurs.
     * @param {FournisseurCreateManyArgs} args - Arguments to create many Fournisseurs.
     * @example
     * // Create many Fournisseurs
     * const fournisseur = await prisma.fournisseur.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FournisseurCreateManyArgs>(args?: SelectSubset<T, FournisseurCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Fournisseurs and returns the data saved in the database.
     * @param {FournisseurCreateManyAndReturnArgs} args - Arguments to create many Fournisseurs.
     * @example
     * // Create many Fournisseurs
     * const fournisseur = await prisma.fournisseur.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Fournisseurs and only return the `id`
     * const fournisseurWithIdOnly = await prisma.fournisseur.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FournisseurCreateManyAndReturnArgs>(args?: SelectSubset<T, FournisseurCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FournisseurPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Fournisseur.
     * @param {FournisseurDeleteArgs} args - Arguments to delete one Fournisseur.
     * @example
     * // Delete one Fournisseur
     * const Fournisseur = await prisma.fournisseur.delete({
     *   where: {
     *     // ... filter to delete one Fournisseur
     *   }
     * })
     * 
     */
    delete<T extends FournisseurDeleteArgs>(args: SelectSubset<T, FournisseurDeleteArgs<ExtArgs>>): Prisma__FournisseurClient<$Result.GetResult<Prisma.$FournisseurPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Fournisseur.
     * @param {FournisseurUpdateArgs} args - Arguments to update one Fournisseur.
     * @example
     * // Update one Fournisseur
     * const fournisseur = await prisma.fournisseur.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FournisseurUpdateArgs>(args: SelectSubset<T, FournisseurUpdateArgs<ExtArgs>>): Prisma__FournisseurClient<$Result.GetResult<Prisma.$FournisseurPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Fournisseurs.
     * @param {FournisseurDeleteManyArgs} args - Arguments to filter Fournisseurs to delete.
     * @example
     * // Delete a few Fournisseurs
     * const { count } = await prisma.fournisseur.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FournisseurDeleteManyArgs>(args?: SelectSubset<T, FournisseurDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Fournisseurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FournisseurUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Fournisseurs
     * const fournisseur = await prisma.fournisseur.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FournisseurUpdateManyArgs>(args: SelectSubset<T, FournisseurUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Fournisseurs and returns the data updated in the database.
     * @param {FournisseurUpdateManyAndReturnArgs} args - Arguments to update many Fournisseurs.
     * @example
     * // Update many Fournisseurs
     * const fournisseur = await prisma.fournisseur.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Fournisseurs and only return the `id`
     * const fournisseurWithIdOnly = await prisma.fournisseur.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FournisseurUpdateManyAndReturnArgs>(args: SelectSubset<T, FournisseurUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FournisseurPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Fournisseur.
     * @param {FournisseurUpsertArgs} args - Arguments to update or create a Fournisseur.
     * @example
     * // Update or create a Fournisseur
     * const fournisseur = await prisma.fournisseur.upsert({
     *   create: {
     *     // ... data to create a Fournisseur
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Fournisseur we want to update
     *   }
     * })
     */
    upsert<T extends FournisseurUpsertArgs>(args: SelectSubset<T, FournisseurUpsertArgs<ExtArgs>>): Prisma__FournisseurClient<$Result.GetResult<Prisma.$FournisseurPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Fournisseurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FournisseurCountArgs} args - Arguments to filter Fournisseurs to count.
     * @example
     * // Count the number of Fournisseurs
     * const count = await prisma.fournisseur.count({
     *   where: {
     *     // ... the filter for the Fournisseurs we want to count
     *   }
     * })
    **/
    count<T extends FournisseurCountArgs>(
      args?: Subset<T, FournisseurCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FournisseurCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Fournisseur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FournisseurAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FournisseurAggregateArgs>(args: Subset<T, FournisseurAggregateArgs>): Prisma.PrismaPromise<GetFournisseurAggregateType<T>>

    /**
     * Group by Fournisseur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FournisseurGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FournisseurGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FournisseurGroupByArgs['orderBy'] }
        : { orderBy?: FournisseurGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FournisseurGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFournisseurGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Fournisseur model
   */
  readonly fields: FournisseurFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Fournisseur.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FournisseurClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    commandes<T extends Fournisseur$commandesArgs<ExtArgs> = {}>(args?: Subset<T, Fournisseur$commandesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommandeFournisseurPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    articles<T extends Fournisseur$articlesArgs<ExtArgs> = {}>(args?: Subset<T, Fournisseur$articlesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Fournisseur model
   */
  interface FournisseurFieldRefs {
    readonly id: FieldRef<"Fournisseur", 'String'>
    readonly nom: FieldRef<"Fournisseur", 'String'>
    readonly email: FieldRef<"Fournisseur", 'String'>
    readonly telephone: FieldRef<"Fournisseur", 'String'>
    readonly createdAt: FieldRef<"Fournisseur", 'DateTime'>
    readonly updatedAt: FieldRef<"Fournisseur", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Fournisseur findUnique
   */
  export type FournisseurFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fournisseur
     */
    select?: FournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fournisseur
     */
    omit?: FournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FournisseurInclude<ExtArgs> | null
    /**
     * Filter, which Fournisseur to fetch.
     */
    where: FournisseurWhereUniqueInput
  }

  /**
   * Fournisseur findUniqueOrThrow
   */
  export type FournisseurFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fournisseur
     */
    select?: FournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fournisseur
     */
    omit?: FournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FournisseurInclude<ExtArgs> | null
    /**
     * Filter, which Fournisseur to fetch.
     */
    where: FournisseurWhereUniqueInput
  }

  /**
   * Fournisseur findFirst
   */
  export type FournisseurFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fournisseur
     */
    select?: FournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fournisseur
     */
    omit?: FournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FournisseurInclude<ExtArgs> | null
    /**
     * Filter, which Fournisseur to fetch.
     */
    where?: FournisseurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fournisseurs to fetch.
     */
    orderBy?: FournisseurOrderByWithRelationInput | FournisseurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fournisseurs.
     */
    cursor?: FournisseurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fournisseurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fournisseurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fournisseurs.
     */
    distinct?: FournisseurScalarFieldEnum | FournisseurScalarFieldEnum[]
  }

  /**
   * Fournisseur findFirstOrThrow
   */
  export type FournisseurFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fournisseur
     */
    select?: FournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fournisseur
     */
    omit?: FournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FournisseurInclude<ExtArgs> | null
    /**
     * Filter, which Fournisseur to fetch.
     */
    where?: FournisseurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fournisseurs to fetch.
     */
    orderBy?: FournisseurOrderByWithRelationInput | FournisseurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fournisseurs.
     */
    cursor?: FournisseurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fournisseurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fournisseurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fournisseurs.
     */
    distinct?: FournisseurScalarFieldEnum | FournisseurScalarFieldEnum[]
  }

  /**
   * Fournisseur findMany
   */
  export type FournisseurFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fournisseur
     */
    select?: FournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fournisseur
     */
    omit?: FournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FournisseurInclude<ExtArgs> | null
    /**
     * Filter, which Fournisseurs to fetch.
     */
    where?: FournisseurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fournisseurs to fetch.
     */
    orderBy?: FournisseurOrderByWithRelationInput | FournisseurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Fournisseurs.
     */
    cursor?: FournisseurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fournisseurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fournisseurs.
     */
    skip?: number
    distinct?: FournisseurScalarFieldEnum | FournisseurScalarFieldEnum[]
  }

  /**
   * Fournisseur create
   */
  export type FournisseurCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fournisseur
     */
    select?: FournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fournisseur
     */
    omit?: FournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FournisseurInclude<ExtArgs> | null
    /**
     * The data needed to create a Fournisseur.
     */
    data: XOR<FournisseurCreateInput, FournisseurUncheckedCreateInput>
  }

  /**
   * Fournisseur createMany
   */
  export type FournisseurCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Fournisseurs.
     */
    data: FournisseurCreateManyInput | FournisseurCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Fournisseur createManyAndReturn
   */
  export type FournisseurCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fournisseur
     */
    select?: FournisseurSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Fournisseur
     */
    omit?: FournisseurOmit<ExtArgs> | null
    /**
     * The data used to create many Fournisseurs.
     */
    data: FournisseurCreateManyInput | FournisseurCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Fournisseur update
   */
  export type FournisseurUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fournisseur
     */
    select?: FournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fournisseur
     */
    omit?: FournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FournisseurInclude<ExtArgs> | null
    /**
     * The data needed to update a Fournisseur.
     */
    data: XOR<FournisseurUpdateInput, FournisseurUncheckedUpdateInput>
    /**
     * Choose, which Fournisseur to update.
     */
    where: FournisseurWhereUniqueInput
  }

  /**
   * Fournisseur updateMany
   */
  export type FournisseurUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Fournisseurs.
     */
    data: XOR<FournisseurUpdateManyMutationInput, FournisseurUncheckedUpdateManyInput>
    /**
     * Filter which Fournisseurs to update
     */
    where?: FournisseurWhereInput
    /**
     * Limit how many Fournisseurs to update.
     */
    limit?: number
  }

  /**
   * Fournisseur updateManyAndReturn
   */
  export type FournisseurUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fournisseur
     */
    select?: FournisseurSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Fournisseur
     */
    omit?: FournisseurOmit<ExtArgs> | null
    /**
     * The data used to update Fournisseurs.
     */
    data: XOR<FournisseurUpdateManyMutationInput, FournisseurUncheckedUpdateManyInput>
    /**
     * Filter which Fournisseurs to update
     */
    where?: FournisseurWhereInput
    /**
     * Limit how many Fournisseurs to update.
     */
    limit?: number
  }

  /**
   * Fournisseur upsert
   */
  export type FournisseurUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fournisseur
     */
    select?: FournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fournisseur
     */
    omit?: FournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FournisseurInclude<ExtArgs> | null
    /**
     * The filter to search for the Fournisseur to update in case it exists.
     */
    where: FournisseurWhereUniqueInput
    /**
     * In case the Fournisseur found by the `where` argument doesn't exist, create a new Fournisseur with this data.
     */
    create: XOR<FournisseurCreateInput, FournisseurUncheckedCreateInput>
    /**
     * In case the Fournisseur was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FournisseurUpdateInput, FournisseurUncheckedUpdateInput>
  }

  /**
   * Fournisseur delete
   */
  export type FournisseurDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fournisseur
     */
    select?: FournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fournisseur
     */
    omit?: FournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FournisseurInclude<ExtArgs> | null
    /**
     * Filter which Fournisseur to delete.
     */
    where: FournisseurWhereUniqueInput
  }

  /**
   * Fournisseur deleteMany
   */
  export type FournisseurDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Fournisseurs to delete
     */
    where?: FournisseurWhereInput
    /**
     * Limit how many Fournisseurs to delete.
     */
    limit?: number
  }

  /**
   * Fournisseur.commandes
   */
  export type Fournisseur$commandesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeFournisseur
     */
    select?: CommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeFournisseur
     */
    omit?: CommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeFournisseurInclude<ExtArgs> | null
    where?: CommandeFournisseurWhereInput
    orderBy?: CommandeFournisseurOrderByWithRelationInput | CommandeFournisseurOrderByWithRelationInput[]
    cursor?: CommandeFournisseurWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommandeFournisseurScalarFieldEnum | CommandeFournisseurScalarFieldEnum[]
  }

  /**
   * Fournisseur.articles
   */
  export type Fournisseur$articlesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: ArticleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Article
     */
    omit?: ArticleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticleInclude<ExtArgs> | null
    where?: ArticleWhereInput
    orderBy?: ArticleOrderByWithRelationInput | ArticleOrderByWithRelationInput[]
    cursor?: ArticleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArticleScalarFieldEnum | ArticleScalarFieldEnum[]
  }

  /**
   * Fournisseur without action
   */
  export type FournisseurDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fournisseur
     */
    select?: FournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Fournisseur
     */
    omit?: FournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FournisseurInclude<ExtArgs> | null
  }


  /**
   * Model Client
   */

  export type AggregateClient = {
    _count: ClientCountAggregateOutputType | null
    _min: ClientMinAggregateOutputType | null
    _max: ClientMaxAggregateOutputType | null
  }

  export type ClientMinAggregateOutputType = {
    id: string | null
    email: string | null
    nom: string | null
    adresse: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ClientMaxAggregateOutputType = {
    id: string | null
    email: string | null
    nom: string | null
    adresse: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ClientCountAggregateOutputType = {
    id: number
    email: number
    nom: number
    adresse: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ClientMinAggregateInputType = {
    id?: true
    email?: true
    nom?: true
    adresse?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ClientMaxAggregateInputType = {
    id?: true
    email?: true
    nom?: true
    adresse?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ClientCountAggregateInputType = {
    id?: true
    email?: true
    nom?: true
    adresse?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ClientAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Client to aggregate.
     */
    where?: ClientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Clients to fetch.
     */
    orderBy?: ClientOrderByWithRelationInput | ClientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ClientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Clients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Clients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Clients
    **/
    _count?: true | ClientCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ClientMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ClientMaxAggregateInputType
  }

  export type GetClientAggregateType<T extends ClientAggregateArgs> = {
        [P in keyof T & keyof AggregateClient]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateClient[P]>
      : GetScalarType<T[P], AggregateClient[P]>
  }




  export type ClientGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ClientWhereInput
    orderBy?: ClientOrderByWithAggregationInput | ClientOrderByWithAggregationInput[]
    by: ClientScalarFieldEnum[] | ClientScalarFieldEnum
    having?: ClientScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ClientCountAggregateInputType | true
    _min?: ClientMinAggregateInputType
    _max?: ClientMaxAggregateInputType
  }

  export type ClientGroupByOutputType = {
    id: string
    email: string
    nom: string | null
    adresse: string | null
    createdAt: Date
    updatedAt: Date
    _count: ClientCountAggregateOutputType | null
    _min: ClientMinAggregateOutputType | null
    _max: ClientMaxAggregateOutputType | null
  }

  type GetClientGroupByPayload<T extends ClientGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ClientGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ClientGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ClientGroupByOutputType[P]>
            : GetScalarType<T[P], ClientGroupByOutputType[P]>
        }
      >
    >


  export type ClientSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    nom?: boolean
    adresse?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    commandes?: boolean | Client$commandesArgs<ExtArgs>
    _count?: boolean | ClientCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["client"]>

  export type ClientSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    nom?: boolean
    adresse?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["client"]>

  export type ClientSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    nom?: boolean
    adresse?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["client"]>

  export type ClientSelectScalar = {
    id?: boolean
    email?: boolean
    nom?: boolean
    adresse?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ClientOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "nom" | "adresse" | "createdAt" | "updatedAt", ExtArgs["result"]["client"]>
  export type ClientInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    commandes?: boolean | Client$commandesArgs<ExtArgs>
    _count?: boolean | ClientCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ClientIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ClientIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ClientPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Client"
    objects: {
      commandes: Prisma.$CommandeClientPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      nom: string | null
      adresse: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["client"]>
    composites: {}
  }

  type ClientGetPayload<S extends boolean | null | undefined | ClientDefaultArgs> = $Result.GetResult<Prisma.$ClientPayload, S>

  type ClientCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ClientFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ClientCountAggregateInputType | true
    }

  export interface ClientDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Client'], meta: { name: 'Client' } }
    /**
     * Find zero or one Client that matches the filter.
     * @param {ClientFindUniqueArgs} args - Arguments to find a Client
     * @example
     * // Get one Client
     * const client = await prisma.client.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ClientFindUniqueArgs>(args: SelectSubset<T, ClientFindUniqueArgs<ExtArgs>>): Prisma__ClientClient<$Result.GetResult<Prisma.$ClientPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Client that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ClientFindUniqueOrThrowArgs} args - Arguments to find a Client
     * @example
     * // Get one Client
     * const client = await prisma.client.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ClientFindUniqueOrThrowArgs>(args: SelectSubset<T, ClientFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ClientClient<$Result.GetResult<Prisma.$ClientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Client that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClientFindFirstArgs} args - Arguments to find a Client
     * @example
     * // Get one Client
     * const client = await prisma.client.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ClientFindFirstArgs>(args?: SelectSubset<T, ClientFindFirstArgs<ExtArgs>>): Prisma__ClientClient<$Result.GetResult<Prisma.$ClientPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Client that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClientFindFirstOrThrowArgs} args - Arguments to find a Client
     * @example
     * // Get one Client
     * const client = await prisma.client.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ClientFindFirstOrThrowArgs>(args?: SelectSubset<T, ClientFindFirstOrThrowArgs<ExtArgs>>): Prisma__ClientClient<$Result.GetResult<Prisma.$ClientPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Clients that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClientFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Clients
     * const clients = await prisma.client.findMany()
     * 
     * // Get first 10 Clients
     * const clients = await prisma.client.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const clientWithIdOnly = await prisma.client.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ClientFindManyArgs>(args?: SelectSubset<T, ClientFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ClientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Client.
     * @param {ClientCreateArgs} args - Arguments to create a Client.
     * @example
     * // Create one Client
     * const Client = await prisma.client.create({
     *   data: {
     *     // ... data to create a Client
     *   }
     * })
     * 
     */
    create<T extends ClientCreateArgs>(args: SelectSubset<T, ClientCreateArgs<ExtArgs>>): Prisma__ClientClient<$Result.GetResult<Prisma.$ClientPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Clients.
     * @param {ClientCreateManyArgs} args - Arguments to create many Clients.
     * @example
     * // Create many Clients
     * const client = await prisma.client.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ClientCreateManyArgs>(args?: SelectSubset<T, ClientCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Clients and returns the data saved in the database.
     * @param {ClientCreateManyAndReturnArgs} args - Arguments to create many Clients.
     * @example
     * // Create many Clients
     * const client = await prisma.client.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Clients and only return the `id`
     * const clientWithIdOnly = await prisma.client.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ClientCreateManyAndReturnArgs>(args?: SelectSubset<T, ClientCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ClientPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Client.
     * @param {ClientDeleteArgs} args - Arguments to delete one Client.
     * @example
     * // Delete one Client
     * const Client = await prisma.client.delete({
     *   where: {
     *     // ... filter to delete one Client
     *   }
     * })
     * 
     */
    delete<T extends ClientDeleteArgs>(args: SelectSubset<T, ClientDeleteArgs<ExtArgs>>): Prisma__ClientClient<$Result.GetResult<Prisma.$ClientPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Client.
     * @param {ClientUpdateArgs} args - Arguments to update one Client.
     * @example
     * // Update one Client
     * const client = await prisma.client.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ClientUpdateArgs>(args: SelectSubset<T, ClientUpdateArgs<ExtArgs>>): Prisma__ClientClient<$Result.GetResult<Prisma.$ClientPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Clients.
     * @param {ClientDeleteManyArgs} args - Arguments to filter Clients to delete.
     * @example
     * // Delete a few Clients
     * const { count } = await prisma.client.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ClientDeleteManyArgs>(args?: SelectSubset<T, ClientDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Clients.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClientUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Clients
     * const client = await prisma.client.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ClientUpdateManyArgs>(args: SelectSubset<T, ClientUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Clients and returns the data updated in the database.
     * @param {ClientUpdateManyAndReturnArgs} args - Arguments to update many Clients.
     * @example
     * // Update many Clients
     * const client = await prisma.client.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Clients and only return the `id`
     * const clientWithIdOnly = await prisma.client.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ClientUpdateManyAndReturnArgs>(args: SelectSubset<T, ClientUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ClientPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Client.
     * @param {ClientUpsertArgs} args - Arguments to update or create a Client.
     * @example
     * // Update or create a Client
     * const client = await prisma.client.upsert({
     *   create: {
     *     // ... data to create a Client
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Client we want to update
     *   }
     * })
     */
    upsert<T extends ClientUpsertArgs>(args: SelectSubset<T, ClientUpsertArgs<ExtArgs>>): Prisma__ClientClient<$Result.GetResult<Prisma.$ClientPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Clients.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClientCountArgs} args - Arguments to filter Clients to count.
     * @example
     * // Count the number of Clients
     * const count = await prisma.client.count({
     *   where: {
     *     // ... the filter for the Clients we want to count
     *   }
     * })
    **/
    count<T extends ClientCountArgs>(
      args?: Subset<T, ClientCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ClientCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Client.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClientAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ClientAggregateArgs>(args: Subset<T, ClientAggregateArgs>): Prisma.PrismaPromise<GetClientAggregateType<T>>

    /**
     * Group by Client.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClientGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ClientGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ClientGroupByArgs['orderBy'] }
        : { orderBy?: ClientGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ClientGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetClientGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Client model
   */
  readonly fields: ClientFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Client.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ClientClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    commandes<T extends Client$commandesArgs<ExtArgs> = {}>(args?: Subset<T, Client$commandesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommandeClientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Client model
   */
  interface ClientFieldRefs {
    readonly id: FieldRef<"Client", 'String'>
    readonly email: FieldRef<"Client", 'String'>
    readonly nom: FieldRef<"Client", 'String'>
    readonly adresse: FieldRef<"Client", 'String'>
    readonly createdAt: FieldRef<"Client", 'DateTime'>
    readonly updatedAt: FieldRef<"Client", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Client findUnique
   */
  export type ClientFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Client
     */
    select?: ClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Client
     */
    omit?: ClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClientInclude<ExtArgs> | null
    /**
     * Filter, which Client to fetch.
     */
    where: ClientWhereUniqueInput
  }

  /**
   * Client findUniqueOrThrow
   */
  export type ClientFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Client
     */
    select?: ClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Client
     */
    omit?: ClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClientInclude<ExtArgs> | null
    /**
     * Filter, which Client to fetch.
     */
    where: ClientWhereUniqueInput
  }

  /**
   * Client findFirst
   */
  export type ClientFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Client
     */
    select?: ClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Client
     */
    omit?: ClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClientInclude<ExtArgs> | null
    /**
     * Filter, which Client to fetch.
     */
    where?: ClientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Clients to fetch.
     */
    orderBy?: ClientOrderByWithRelationInput | ClientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Clients.
     */
    cursor?: ClientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Clients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Clients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Clients.
     */
    distinct?: ClientScalarFieldEnum | ClientScalarFieldEnum[]
  }

  /**
   * Client findFirstOrThrow
   */
  export type ClientFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Client
     */
    select?: ClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Client
     */
    omit?: ClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClientInclude<ExtArgs> | null
    /**
     * Filter, which Client to fetch.
     */
    where?: ClientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Clients to fetch.
     */
    orderBy?: ClientOrderByWithRelationInput | ClientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Clients.
     */
    cursor?: ClientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Clients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Clients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Clients.
     */
    distinct?: ClientScalarFieldEnum | ClientScalarFieldEnum[]
  }

  /**
   * Client findMany
   */
  export type ClientFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Client
     */
    select?: ClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Client
     */
    omit?: ClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClientInclude<ExtArgs> | null
    /**
     * Filter, which Clients to fetch.
     */
    where?: ClientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Clients to fetch.
     */
    orderBy?: ClientOrderByWithRelationInput | ClientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Clients.
     */
    cursor?: ClientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Clients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Clients.
     */
    skip?: number
    distinct?: ClientScalarFieldEnum | ClientScalarFieldEnum[]
  }

  /**
   * Client create
   */
  export type ClientCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Client
     */
    select?: ClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Client
     */
    omit?: ClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClientInclude<ExtArgs> | null
    /**
     * The data needed to create a Client.
     */
    data: XOR<ClientCreateInput, ClientUncheckedCreateInput>
  }

  /**
   * Client createMany
   */
  export type ClientCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Clients.
     */
    data: ClientCreateManyInput | ClientCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Client createManyAndReturn
   */
  export type ClientCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Client
     */
    select?: ClientSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Client
     */
    omit?: ClientOmit<ExtArgs> | null
    /**
     * The data used to create many Clients.
     */
    data: ClientCreateManyInput | ClientCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Client update
   */
  export type ClientUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Client
     */
    select?: ClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Client
     */
    omit?: ClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClientInclude<ExtArgs> | null
    /**
     * The data needed to update a Client.
     */
    data: XOR<ClientUpdateInput, ClientUncheckedUpdateInput>
    /**
     * Choose, which Client to update.
     */
    where: ClientWhereUniqueInput
  }

  /**
   * Client updateMany
   */
  export type ClientUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Clients.
     */
    data: XOR<ClientUpdateManyMutationInput, ClientUncheckedUpdateManyInput>
    /**
     * Filter which Clients to update
     */
    where?: ClientWhereInput
    /**
     * Limit how many Clients to update.
     */
    limit?: number
  }

  /**
   * Client updateManyAndReturn
   */
  export type ClientUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Client
     */
    select?: ClientSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Client
     */
    omit?: ClientOmit<ExtArgs> | null
    /**
     * The data used to update Clients.
     */
    data: XOR<ClientUpdateManyMutationInput, ClientUncheckedUpdateManyInput>
    /**
     * Filter which Clients to update
     */
    where?: ClientWhereInput
    /**
     * Limit how many Clients to update.
     */
    limit?: number
  }

  /**
   * Client upsert
   */
  export type ClientUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Client
     */
    select?: ClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Client
     */
    omit?: ClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClientInclude<ExtArgs> | null
    /**
     * The filter to search for the Client to update in case it exists.
     */
    where: ClientWhereUniqueInput
    /**
     * In case the Client found by the `where` argument doesn't exist, create a new Client with this data.
     */
    create: XOR<ClientCreateInput, ClientUncheckedCreateInput>
    /**
     * In case the Client was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ClientUpdateInput, ClientUncheckedUpdateInput>
  }

  /**
   * Client delete
   */
  export type ClientDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Client
     */
    select?: ClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Client
     */
    omit?: ClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClientInclude<ExtArgs> | null
    /**
     * Filter which Client to delete.
     */
    where: ClientWhereUniqueInput
  }

  /**
   * Client deleteMany
   */
  export type ClientDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Clients to delete
     */
    where?: ClientWhereInput
    /**
     * Limit how many Clients to delete.
     */
    limit?: number
  }

  /**
   * Client.commandes
   */
  export type Client$commandesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeClient
     */
    select?: CommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeClient
     */
    omit?: CommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeClientInclude<ExtArgs> | null
    where?: CommandeClientWhereInput
    orderBy?: CommandeClientOrderByWithRelationInput | CommandeClientOrderByWithRelationInput[]
    cursor?: CommandeClientWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommandeClientScalarFieldEnum | CommandeClientScalarFieldEnum[]
  }

  /**
   * Client without action
   */
  export type ClientDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Client
     */
    select?: ClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Client
     */
    omit?: ClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClientInclude<ExtArgs> | null
  }


  /**
   * Model Article
   */

  export type AggregateArticle = {
    _count: ArticleCountAggregateOutputType | null
    _avg: ArticleAvgAggregateOutputType | null
    _sum: ArticleSumAggregateOutputType | null
    _min: ArticleMinAggregateOutputType | null
    _max: ArticleMaxAggregateOutputType | null
  }

  export type ArticleAvgAggregateOutputType = {
    annee: number | null
    prixUnitaire: Decimal | null
    prixCarton: Decimal | null
    seuilMinimum: number | null
  }

  export type ArticleSumAggregateOutputType = {
    annee: number | null
    prixUnitaire: Decimal | null
    prixCarton: Decimal | null
    seuilMinimum: number | null
  }

  export type ArticleMinAggregateOutputType = {
    id: string | null
    libelle: string | null
    reference: string | null
    annee: number | null
    prixUnitaire: Decimal | null
    prixCarton: Decimal | null
    seuilMinimum: number | null
    photoUrl: string | null
    familleId: string | null
    maisonId: string | null
    fournisseurId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ArticleMaxAggregateOutputType = {
    id: string | null
    libelle: string | null
    reference: string | null
    annee: number | null
    prixUnitaire: Decimal | null
    prixCarton: Decimal | null
    seuilMinimum: number | null
    photoUrl: string | null
    familleId: string | null
    maisonId: string | null
    fournisseurId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ArticleCountAggregateOutputType = {
    id: number
    libelle: number
    reference: number
    annee: number
    prixUnitaire: number
    prixCarton: number
    seuilMinimum: number
    photoUrl: number
    familleId: number
    maisonId: number
    fournisseurId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ArticleAvgAggregateInputType = {
    annee?: true
    prixUnitaire?: true
    prixCarton?: true
    seuilMinimum?: true
  }

  export type ArticleSumAggregateInputType = {
    annee?: true
    prixUnitaire?: true
    prixCarton?: true
    seuilMinimum?: true
  }

  export type ArticleMinAggregateInputType = {
    id?: true
    libelle?: true
    reference?: true
    annee?: true
    prixUnitaire?: true
    prixCarton?: true
    seuilMinimum?: true
    photoUrl?: true
    familleId?: true
    maisonId?: true
    fournisseurId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ArticleMaxAggregateInputType = {
    id?: true
    libelle?: true
    reference?: true
    annee?: true
    prixUnitaire?: true
    prixCarton?: true
    seuilMinimum?: true
    photoUrl?: true
    familleId?: true
    maisonId?: true
    fournisseurId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ArticleCountAggregateInputType = {
    id?: true
    libelle?: true
    reference?: true
    annee?: true
    prixUnitaire?: true
    prixCarton?: true
    seuilMinimum?: true
    photoUrl?: true
    familleId?: true
    maisonId?: true
    fournisseurId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ArticleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Article to aggregate.
     */
    where?: ArticleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Articles to fetch.
     */
    orderBy?: ArticleOrderByWithRelationInput | ArticleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArticleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Articles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Articles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Articles
    **/
    _count?: true | ArticleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ArticleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ArticleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArticleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArticleMaxAggregateInputType
  }

  export type GetArticleAggregateType<T extends ArticleAggregateArgs> = {
        [P in keyof T & keyof AggregateArticle]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArticle[P]>
      : GetScalarType<T[P], AggregateArticle[P]>
  }




  export type ArticleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArticleWhereInput
    orderBy?: ArticleOrderByWithAggregationInput | ArticleOrderByWithAggregationInput[]
    by: ArticleScalarFieldEnum[] | ArticleScalarFieldEnum
    having?: ArticleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArticleCountAggregateInputType | true
    _avg?: ArticleAvgAggregateInputType
    _sum?: ArticleSumAggregateInputType
    _min?: ArticleMinAggregateInputType
    _max?: ArticleMaxAggregateInputType
  }

  export type ArticleGroupByOutputType = {
    id: string
    libelle: string
    reference: string
    annee: number | null
    prixUnitaire: Decimal
    prixCarton: Decimal | null
    seuilMinimum: number
    photoUrl: string | null
    familleId: string
    maisonId: string
    fournisseurId: string
    createdAt: Date
    updatedAt: Date
    _count: ArticleCountAggregateOutputType | null
    _avg: ArticleAvgAggregateOutputType | null
    _sum: ArticleSumAggregateOutputType | null
    _min: ArticleMinAggregateOutputType | null
    _max: ArticleMaxAggregateOutputType | null
  }

  type GetArticleGroupByPayload<T extends ArticleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArticleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArticleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArticleGroupByOutputType[P]>
            : GetScalarType<T[P], ArticleGroupByOutputType[P]>
        }
      >
    >


  export type ArticleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    libelle?: boolean
    reference?: boolean
    annee?: boolean
    prixUnitaire?: boolean
    prixCarton?: boolean
    seuilMinimum?: boolean
    photoUrl?: boolean
    familleId?: boolean
    maisonId?: boolean
    fournisseurId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    famille?: boolean | FamilleDefaultArgs<ExtArgs>
    maison?: boolean | MaisonDefaultArgs<ExtArgs>
    fournisseur?: boolean | FournisseurDefaultArgs<ExtArgs>
    mouvements?: boolean | Article$mouvementsArgs<ExtArgs>
    lignesCmdFourn?: boolean | Article$lignesCmdFournArgs<ExtArgs>
    lignesCmdClient?: boolean | Article$lignesCmdClientArgs<ExtArgs>
    _count?: boolean | ArticleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["article"]>

  export type ArticleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    libelle?: boolean
    reference?: boolean
    annee?: boolean
    prixUnitaire?: boolean
    prixCarton?: boolean
    seuilMinimum?: boolean
    photoUrl?: boolean
    familleId?: boolean
    maisonId?: boolean
    fournisseurId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    famille?: boolean | FamilleDefaultArgs<ExtArgs>
    maison?: boolean | MaisonDefaultArgs<ExtArgs>
    fournisseur?: boolean | FournisseurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["article"]>

  export type ArticleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    libelle?: boolean
    reference?: boolean
    annee?: boolean
    prixUnitaire?: boolean
    prixCarton?: boolean
    seuilMinimum?: boolean
    photoUrl?: boolean
    familleId?: boolean
    maisonId?: boolean
    fournisseurId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    famille?: boolean | FamilleDefaultArgs<ExtArgs>
    maison?: boolean | MaisonDefaultArgs<ExtArgs>
    fournisseur?: boolean | FournisseurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["article"]>

  export type ArticleSelectScalar = {
    id?: boolean
    libelle?: boolean
    reference?: boolean
    annee?: boolean
    prixUnitaire?: boolean
    prixCarton?: boolean
    seuilMinimum?: boolean
    photoUrl?: boolean
    familleId?: boolean
    maisonId?: boolean
    fournisseurId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ArticleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "libelle" | "reference" | "annee" | "prixUnitaire" | "prixCarton" | "seuilMinimum" | "photoUrl" | "familleId" | "maisonId" | "fournisseurId" | "createdAt" | "updatedAt", ExtArgs["result"]["article"]>
  export type ArticleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    famille?: boolean | FamilleDefaultArgs<ExtArgs>
    maison?: boolean | MaisonDefaultArgs<ExtArgs>
    fournisseur?: boolean | FournisseurDefaultArgs<ExtArgs>
    mouvements?: boolean | Article$mouvementsArgs<ExtArgs>
    lignesCmdFourn?: boolean | Article$lignesCmdFournArgs<ExtArgs>
    lignesCmdClient?: boolean | Article$lignesCmdClientArgs<ExtArgs>
    _count?: boolean | ArticleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ArticleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    famille?: boolean | FamilleDefaultArgs<ExtArgs>
    maison?: boolean | MaisonDefaultArgs<ExtArgs>
    fournisseur?: boolean | FournisseurDefaultArgs<ExtArgs>
  }
  export type ArticleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    famille?: boolean | FamilleDefaultArgs<ExtArgs>
    maison?: boolean | MaisonDefaultArgs<ExtArgs>
    fournisseur?: boolean | FournisseurDefaultArgs<ExtArgs>
  }

  export type $ArticlePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Article"
    objects: {
      famille: Prisma.$FamillePayload<ExtArgs>
      maison: Prisma.$MaisonPayload<ExtArgs>
      fournisseur: Prisma.$FournisseurPayload<ExtArgs>
      mouvements: Prisma.$MouvementStockPayload<ExtArgs>[]
      lignesCmdFourn: Prisma.$LigneCommandeFournisseurPayload<ExtArgs>[]
      lignesCmdClient: Prisma.$LigneCommandeClientPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      libelle: string
      reference: string
      annee: number | null
      prixUnitaire: Prisma.Decimal
      prixCarton: Prisma.Decimal | null
      seuilMinimum: number
      photoUrl: string | null
      familleId: string
      maisonId: string
      fournisseurId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["article"]>
    composites: {}
  }

  type ArticleGetPayload<S extends boolean | null | undefined | ArticleDefaultArgs> = $Result.GetResult<Prisma.$ArticlePayload, S>

  type ArticleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ArticleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ArticleCountAggregateInputType | true
    }

  export interface ArticleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Article'], meta: { name: 'Article' } }
    /**
     * Find zero or one Article that matches the filter.
     * @param {ArticleFindUniqueArgs} args - Arguments to find a Article
     * @example
     * // Get one Article
     * const article = await prisma.article.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArticleFindUniqueArgs>(args: SelectSubset<T, ArticleFindUniqueArgs<ExtArgs>>): Prisma__ArticleClient<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Article that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ArticleFindUniqueOrThrowArgs} args - Arguments to find a Article
     * @example
     * // Get one Article
     * const article = await prisma.article.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArticleFindUniqueOrThrowArgs>(args: SelectSubset<T, ArticleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArticleClient<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Article that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArticleFindFirstArgs} args - Arguments to find a Article
     * @example
     * // Get one Article
     * const article = await prisma.article.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArticleFindFirstArgs>(args?: SelectSubset<T, ArticleFindFirstArgs<ExtArgs>>): Prisma__ArticleClient<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Article that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArticleFindFirstOrThrowArgs} args - Arguments to find a Article
     * @example
     * // Get one Article
     * const article = await prisma.article.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArticleFindFirstOrThrowArgs>(args?: SelectSubset<T, ArticleFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArticleClient<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Articles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArticleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Articles
     * const articles = await prisma.article.findMany()
     * 
     * // Get first 10 Articles
     * const articles = await prisma.article.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const articleWithIdOnly = await prisma.article.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ArticleFindManyArgs>(args?: SelectSubset<T, ArticleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Article.
     * @param {ArticleCreateArgs} args - Arguments to create a Article.
     * @example
     * // Create one Article
     * const Article = await prisma.article.create({
     *   data: {
     *     // ... data to create a Article
     *   }
     * })
     * 
     */
    create<T extends ArticleCreateArgs>(args: SelectSubset<T, ArticleCreateArgs<ExtArgs>>): Prisma__ArticleClient<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Articles.
     * @param {ArticleCreateManyArgs} args - Arguments to create many Articles.
     * @example
     * // Create many Articles
     * const article = await prisma.article.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArticleCreateManyArgs>(args?: SelectSubset<T, ArticleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Articles and returns the data saved in the database.
     * @param {ArticleCreateManyAndReturnArgs} args - Arguments to create many Articles.
     * @example
     * // Create many Articles
     * const article = await prisma.article.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Articles and only return the `id`
     * const articleWithIdOnly = await prisma.article.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ArticleCreateManyAndReturnArgs>(args?: SelectSubset<T, ArticleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Article.
     * @param {ArticleDeleteArgs} args - Arguments to delete one Article.
     * @example
     * // Delete one Article
     * const Article = await prisma.article.delete({
     *   where: {
     *     // ... filter to delete one Article
     *   }
     * })
     * 
     */
    delete<T extends ArticleDeleteArgs>(args: SelectSubset<T, ArticleDeleteArgs<ExtArgs>>): Prisma__ArticleClient<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Article.
     * @param {ArticleUpdateArgs} args - Arguments to update one Article.
     * @example
     * // Update one Article
     * const article = await prisma.article.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArticleUpdateArgs>(args: SelectSubset<T, ArticleUpdateArgs<ExtArgs>>): Prisma__ArticleClient<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Articles.
     * @param {ArticleDeleteManyArgs} args - Arguments to filter Articles to delete.
     * @example
     * // Delete a few Articles
     * const { count } = await prisma.article.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArticleDeleteManyArgs>(args?: SelectSubset<T, ArticleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Articles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArticleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Articles
     * const article = await prisma.article.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArticleUpdateManyArgs>(args: SelectSubset<T, ArticleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Articles and returns the data updated in the database.
     * @param {ArticleUpdateManyAndReturnArgs} args - Arguments to update many Articles.
     * @example
     * // Update many Articles
     * const article = await prisma.article.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Articles and only return the `id`
     * const articleWithIdOnly = await prisma.article.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ArticleUpdateManyAndReturnArgs>(args: SelectSubset<T, ArticleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Article.
     * @param {ArticleUpsertArgs} args - Arguments to update or create a Article.
     * @example
     * // Update or create a Article
     * const article = await prisma.article.upsert({
     *   create: {
     *     // ... data to create a Article
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Article we want to update
     *   }
     * })
     */
    upsert<T extends ArticleUpsertArgs>(args: SelectSubset<T, ArticleUpsertArgs<ExtArgs>>): Prisma__ArticleClient<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Articles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArticleCountArgs} args - Arguments to filter Articles to count.
     * @example
     * // Count the number of Articles
     * const count = await prisma.article.count({
     *   where: {
     *     // ... the filter for the Articles we want to count
     *   }
     * })
    **/
    count<T extends ArticleCountArgs>(
      args?: Subset<T, ArticleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArticleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Article.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArticleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ArticleAggregateArgs>(args: Subset<T, ArticleAggregateArgs>): Prisma.PrismaPromise<GetArticleAggregateType<T>>

    /**
     * Group by Article.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArticleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ArticleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArticleGroupByArgs['orderBy'] }
        : { orderBy?: ArticleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ArticleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArticleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Article model
   */
  readonly fields: ArticleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Article.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArticleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    famille<T extends FamilleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FamilleDefaultArgs<ExtArgs>>): Prisma__FamilleClient<$Result.GetResult<Prisma.$FamillePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    maison<T extends MaisonDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MaisonDefaultArgs<ExtArgs>>): Prisma__MaisonClient<$Result.GetResult<Prisma.$MaisonPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    fournisseur<T extends FournisseurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FournisseurDefaultArgs<ExtArgs>>): Prisma__FournisseurClient<$Result.GetResult<Prisma.$FournisseurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    mouvements<T extends Article$mouvementsArgs<ExtArgs> = {}>(args?: Subset<T, Article$mouvementsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MouvementStockPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    lignesCmdFourn<T extends Article$lignesCmdFournArgs<ExtArgs> = {}>(args?: Subset<T, Article$lignesCmdFournArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LigneCommandeFournisseurPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    lignesCmdClient<T extends Article$lignesCmdClientArgs<ExtArgs> = {}>(args?: Subset<T, Article$lignesCmdClientArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LigneCommandeClientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Article model
   */
  interface ArticleFieldRefs {
    readonly id: FieldRef<"Article", 'String'>
    readonly libelle: FieldRef<"Article", 'String'>
    readonly reference: FieldRef<"Article", 'String'>
    readonly annee: FieldRef<"Article", 'Int'>
    readonly prixUnitaire: FieldRef<"Article", 'Decimal'>
    readonly prixCarton: FieldRef<"Article", 'Decimal'>
    readonly seuilMinimum: FieldRef<"Article", 'Int'>
    readonly photoUrl: FieldRef<"Article", 'String'>
    readonly familleId: FieldRef<"Article", 'String'>
    readonly maisonId: FieldRef<"Article", 'String'>
    readonly fournisseurId: FieldRef<"Article", 'String'>
    readonly createdAt: FieldRef<"Article", 'DateTime'>
    readonly updatedAt: FieldRef<"Article", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Article findUnique
   */
  export type ArticleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: ArticleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Article
     */
    omit?: ArticleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticleInclude<ExtArgs> | null
    /**
     * Filter, which Article to fetch.
     */
    where: ArticleWhereUniqueInput
  }

  /**
   * Article findUniqueOrThrow
   */
  export type ArticleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: ArticleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Article
     */
    omit?: ArticleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticleInclude<ExtArgs> | null
    /**
     * Filter, which Article to fetch.
     */
    where: ArticleWhereUniqueInput
  }

  /**
   * Article findFirst
   */
  export type ArticleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: ArticleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Article
     */
    omit?: ArticleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticleInclude<ExtArgs> | null
    /**
     * Filter, which Article to fetch.
     */
    where?: ArticleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Articles to fetch.
     */
    orderBy?: ArticleOrderByWithRelationInput | ArticleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Articles.
     */
    cursor?: ArticleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Articles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Articles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Articles.
     */
    distinct?: ArticleScalarFieldEnum | ArticleScalarFieldEnum[]
  }

  /**
   * Article findFirstOrThrow
   */
  export type ArticleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: ArticleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Article
     */
    omit?: ArticleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticleInclude<ExtArgs> | null
    /**
     * Filter, which Article to fetch.
     */
    where?: ArticleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Articles to fetch.
     */
    orderBy?: ArticleOrderByWithRelationInput | ArticleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Articles.
     */
    cursor?: ArticleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Articles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Articles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Articles.
     */
    distinct?: ArticleScalarFieldEnum | ArticleScalarFieldEnum[]
  }

  /**
   * Article findMany
   */
  export type ArticleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: ArticleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Article
     */
    omit?: ArticleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticleInclude<ExtArgs> | null
    /**
     * Filter, which Articles to fetch.
     */
    where?: ArticleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Articles to fetch.
     */
    orderBy?: ArticleOrderByWithRelationInput | ArticleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Articles.
     */
    cursor?: ArticleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Articles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Articles.
     */
    skip?: number
    distinct?: ArticleScalarFieldEnum | ArticleScalarFieldEnum[]
  }

  /**
   * Article create
   */
  export type ArticleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: ArticleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Article
     */
    omit?: ArticleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticleInclude<ExtArgs> | null
    /**
     * The data needed to create a Article.
     */
    data: XOR<ArticleCreateInput, ArticleUncheckedCreateInput>
  }

  /**
   * Article createMany
   */
  export type ArticleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Articles.
     */
    data: ArticleCreateManyInput | ArticleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Article createManyAndReturn
   */
  export type ArticleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: ArticleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Article
     */
    omit?: ArticleOmit<ExtArgs> | null
    /**
     * The data used to create many Articles.
     */
    data: ArticleCreateManyInput | ArticleCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticleIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Article update
   */
  export type ArticleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: ArticleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Article
     */
    omit?: ArticleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticleInclude<ExtArgs> | null
    /**
     * The data needed to update a Article.
     */
    data: XOR<ArticleUpdateInput, ArticleUncheckedUpdateInput>
    /**
     * Choose, which Article to update.
     */
    where: ArticleWhereUniqueInput
  }

  /**
   * Article updateMany
   */
  export type ArticleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Articles.
     */
    data: XOR<ArticleUpdateManyMutationInput, ArticleUncheckedUpdateManyInput>
    /**
     * Filter which Articles to update
     */
    where?: ArticleWhereInput
    /**
     * Limit how many Articles to update.
     */
    limit?: number
  }

  /**
   * Article updateManyAndReturn
   */
  export type ArticleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: ArticleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Article
     */
    omit?: ArticleOmit<ExtArgs> | null
    /**
     * The data used to update Articles.
     */
    data: XOR<ArticleUpdateManyMutationInput, ArticleUncheckedUpdateManyInput>
    /**
     * Filter which Articles to update
     */
    where?: ArticleWhereInput
    /**
     * Limit how many Articles to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticleIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Article upsert
   */
  export type ArticleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: ArticleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Article
     */
    omit?: ArticleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticleInclude<ExtArgs> | null
    /**
     * The filter to search for the Article to update in case it exists.
     */
    where: ArticleWhereUniqueInput
    /**
     * In case the Article found by the `where` argument doesn't exist, create a new Article with this data.
     */
    create: XOR<ArticleCreateInput, ArticleUncheckedCreateInput>
    /**
     * In case the Article was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArticleUpdateInput, ArticleUncheckedUpdateInput>
  }

  /**
   * Article delete
   */
  export type ArticleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: ArticleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Article
     */
    omit?: ArticleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticleInclude<ExtArgs> | null
    /**
     * Filter which Article to delete.
     */
    where: ArticleWhereUniqueInput
  }

  /**
   * Article deleteMany
   */
  export type ArticleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Articles to delete
     */
    where?: ArticleWhereInput
    /**
     * Limit how many Articles to delete.
     */
    limit?: number
  }

  /**
   * Article.mouvements
   */
  export type Article$mouvementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MouvementStock
     */
    select?: MouvementStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MouvementStock
     */
    omit?: MouvementStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MouvementStockInclude<ExtArgs> | null
    where?: MouvementStockWhereInput
    orderBy?: MouvementStockOrderByWithRelationInput | MouvementStockOrderByWithRelationInput[]
    cursor?: MouvementStockWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MouvementStockScalarFieldEnum | MouvementStockScalarFieldEnum[]
  }

  /**
   * Article.lignesCmdFourn
   */
  export type Article$lignesCmdFournArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeFournisseur
     */
    select?: LigneCommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeFournisseur
     */
    omit?: LigneCommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeFournisseurInclude<ExtArgs> | null
    where?: LigneCommandeFournisseurWhereInput
    orderBy?: LigneCommandeFournisseurOrderByWithRelationInput | LigneCommandeFournisseurOrderByWithRelationInput[]
    cursor?: LigneCommandeFournisseurWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LigneCommandeFournisseurScalarFieldEnum | LigneCommandeFournisseurScalarFieldEnum[]
  }

  /**
   * Article.lignesCmdClient
   */
  export type Article$lignesCmdClientArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeClient
     */
    select?: LigneCommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeClient
     */
    omit?: LigneCommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeClientInclude<ExtArgs> | null
    where?: LigneCommandeClientWhereInput
    orderBy?: LigneCommandeClientOrderByWithRelationInput | LigneCommandeClientOrderByWithRelationInput[]
    cursor?: LigneCommandeClientWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LigneCommandeClientScalarFieldEnum | LigneCommandeClientScalarFieldEnum[]
  }

  /**
   * Article without action
   */
  export type ArticleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Article
     */
    select?: ArticleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Article
     */
    omit?: ArticleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArticleInclude<ExtArgs> | null
  }


  /**
   * Model MouvementStock
   */

  export type AggregateMouvementStock = {
    _count: MouvementStockCountAggregateOutputType | null
    _avg: MouvementStockAvgAggregateOutputType | null
    _sum: MouvementStockSumAggregateOutputType | null
    _min: MouvementStockMinAggregateOutputType | null
    _max: MouvementStockMaxAggregateOutputType | null
  }

  export type MouvementStockAvgAggregateOutputType = {
    quantite: number | null
  }

  export type MouvementStockSumAggregateOutputType = {
    quantite: number | null
  }

  export type MouvementStockMinAggregateOutputType = {
    id: string | null
    articleId: string | null
    quantite: number | null
    type: $Enums.TypeMouvementStock | null
    motif: string | null
    createdAt: Date | null
  }

  export type MouvementStockMaxAggregateOutputType = {
    id: string | null
    articleId: string | null
    quantite: number | null
    type: $Enums.TypeMouvementStock | null
    motif: string | null
    createdAt: Date | null
  }

  export type MouvementStockCountAggregateOutputType = {
    id: number
    articleId: number
    quantite: number
    type: number
    motif: number
    createdAt: number
    _all: number
  }


  export type MouvementStockAvgAggregateInputType = {
    quantite?: true
  }

  export type MouvementStockSumAggregateInputType = {
    quantite?: true
  }

  export type MouvementStockMinAggregateInputType = {
    id?: true
    articleId?: true
    quantite?: true
    type?: true
    motif?: true
    createdAt?: true
  }

  export type MouvementStockMaxAggregateInputType = {
    id?: true
    articleId?: true
    quantite?: true
    type?: true
    motif?: true
    createdAt?: true
  }

  export type MouvementStockCountAggregateInputType = {
    id?: true
    articleId?: true
    quantite?: true
    type?: true
    motif?: true
    createdAt?: true
    _all?: true
  }

  export type MouvementStockAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MouvementStock to aggregate.
     */
    where?: MouvementStockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MouvementStocks to fetch.
     */
    orderBy?: MouvementStockOrderByWithRelationInput | MouvementStockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MouvementStockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MouvementStocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MouvementStocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MouvementStocks
    **/
    _count?: true | MouvementStockCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MouvementStockAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MouvementStockSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MouvementStockMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MouvementStockMaxAggregateInputType
  }

  export type GetMouvementStockAggregateType<T extends MouvementStockAggregateArgs> = {
        [P in keyof T & keyof AggregateMouvementStock]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMouvementStock[P]>
      : GetScalarType<T[P], AggregateMouvementStock[P]>
  }




  export type MouvementStockGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MouvementStockWhereInput
    orderBy?: MouvementStockOrderByWithAggregationInput | MouvementStockOrderByWithAggregationInput[]
    by: MouvementStockScalarFieldEnum[] | MouvementStockScalarFieldEnum
    having?: MouvementStockScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MouvementStockCountAggregateInputType | true
    _avg?: MouvementStockAvgAggregateInputType
    _sum?: MouvementStockSumAggregateInputType
    _min?: MouvementStockMinAggregateInputType
    _max?: MouvementStockMaxAggregateInputType
  }

  export type MouvementStockGroupByOutputType = {
    id: string
    articleId: string
    quantite: number
    type: $Enums.TypeMouvementStock
    motif: string | null
    createdAt: Date
    _count: MouvementStockCountAggregateOutputType | null
    _avg: MouvementStockAvgAggregateOutputType | null
    _sum: MouvementStockSumAggregateOutputType | null
    _min: MouvementStockMinAggregateOutputType | null
    _max: MouvementStockMaxAggregateOutputType | null
  }

  type GetMouvementStockGroupByPayload<T extends MouvementStockGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MouvementStockGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MouvementStockGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MouvementStockGroupByOutputType[P]>
            : GetScalarType<T[P], MouvementStockGroupByOutputType[P]>
        }
      >
    >


  export type MouvementStockSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    articleId?: boolean
    quantite?: boolean
    type?: boolean
    motif?: boolean
    createdAt?: boolean
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mouvementStock"]>

  export type MouvementStockSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    articleId?: boolean
    quantite?: boolean
    type?: boolean
    motif?: boolean
    createdAt?: boolean
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mouvementStock"]>

  export type MouvementStockSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    articleId?: boolean
    quantite?: boolean
    type?: boolean
    motif?: boolean
    createdAt?: boolean
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mouvementStock"]>

  export type MouvementStockSelectScalar = {
    id?: boolean
    articleId?: boolean
    quantite?: boolean
    type?: boolean
    motif?: boolean
    createdAt?: boolean
  }

  export type MouvementStockOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "articleId" | "quantite" | "type" | "motif" | "createdAt", ExtArgs["result"]["mouvementStock"]>
  export type MouvementStockInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }
  export type MouvementStockIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }
  export type MouvementStockIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }

  export type $MouvementStockPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MouvementStock"
    objects: {
      article: Prisma.$ArticlePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      articleId: string
      quantite: number
      type: $Enums.TypeMouvementStock
      motif: string | null
      createdAt: Date
    }, ExtArgs["result"]["mouvementStock"]>
    composites: {}
  }

  type MouvementStockGetPayload<S extends boolean | null | undefined | MouvementStockDefaultArgs> = $Result.GetResult<Prisma.$MouvementStockPayload, S>

  type MouvementStockCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MouvementStockFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MouvementStockCountAggregateInputType | true
    }

  export interface MouvementStockDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MouvementStock'], meta: { name: 'MouvementStock' } }
    /**
     * Find zero or one MouvementStock that matches the filter.
     * @param {MouvementStockFindUniqueArgs} args - Arguments to find a MouvementStock
     * @example
     * // Get one MouvementStock
     * const mouvementStock = await prisma.mouvementStock.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MouvementStockFindUniqueArgs>(args: SelectSubset<T, MouvementStockFindUniqueArgs<ExtArgs>>): Prisma__MouvementStockClient<$Result.GetResult<Prisma.$MouvementStockPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MouvementStock that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MouvementStockFindUniqueOrThrowArgs} args - Arguments to find a MouvementStock
     * @example
     * // Get one MouvementStock
     * const mouvementStock = await prisma.mouvementStock.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MouvementStockFindUniqueOrThrowArgs>(args: SelectSubset<T, MouvementStockFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MouvementStockClient<$Result.GetResult<Prisma.$MouvementStockPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MouvementStock that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MouvementStockFindFirstArgs} args - Arguments to find a MouvementStock
     * @example
     * // Get one MouvementStock
     * const mouvementStock = await prisma.mouvementStock.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MouvementStockFindFirstArgs>(args?: SelectSubset<T, MouvementStockFindFirstArgs<ExtArgs>>): Prisma__MouvementStockClient<$Result.GetResult<Prisma.$MouvementStockPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MouvementStock that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MouvementStockFindFirstOrThrowArgs} args - Arguments to find a MouvementStock
     * @example
     * // Get one MouvementStock
     * const mouvementStock = await prisma.mouvementStock.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MouvementStockFindFirstOrThrowArgs>(args?: SelectSubset<T, MouvementStockFindFirstOrThrowArgs<ExtArgs>>): Prisma__MouvementStockClient<$Result.GetResult<Prisma.$MouvementStockPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MouvementStocks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MouvementStockFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MouvementStocks
     * const mouvementStocks = await prisma.mouvementStock.findMany()
     * 
     * // Get first 10 MouvementStocks
     * const mouvementStocks = await prisma.mouvementStock.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const mouvementStockWithIdOnly = await prisma.mouvementStock.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MouvementStockFindManyArgs>(args?: SelectSubset<T, MouvementStockFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MouvementStockPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MouvementStock.
     * @param {MouvementStockCreateArgs} args - Arguments to create a MouvementStock.
     * @example
     * // Create one MouvementStock
     * const MouvementStock = await prisma.mouvementStock.create({
     *   data: {
     *     // ... data to create a MouvementStock
     *   }
     * })
     * 
     */
    create<T extends MouvementStockCreateArgs>(args: SelectSubset<T, MouvementStockCreateArgs<ExtArgs>>): Prisma__MouvementStockClient<$Result.GetResult<Prisma.$MouvementStockPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MouvementStocks.
     * @param {MouvementStockCreateManyArgs} args - Arguments to create many MouvementStocks.
     * @example
     * // Create many MouvementStocks
     * const mouvementStock = await prisma.mouvementStock.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MouvementStockCreateManyArgs>(args?: SelectSubset<T, MouvementStockCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MouvementStocks and returns the data saved in the database.
     * @param {MouvementStockCreateManyAndReturnArgs} args - Arguments to create many MouvementStocks.
     * @example
     * // Create many MouvementStocks
     * const mouvementStock = await prisma.mouvementStock.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MouvementStocks and only return the `id`
     * const mouvementStockWithIdOnly = await prisma.mouvementStock.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MouvementStockCreateManyAndReturnArgs>(args?: SelectSubset<T, MouvementStockCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MouvementStockPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MouvementStock.
     * @param {MouvementStockDeleteArgs} args - Arguments to delete one MouvementStock.
     * @example
     * // Delete one MouvementStock
     * const MouvementStock = await prisma.mouvementStock.delete({
     *   where: {
     *     // ... filter to delete one MouvementStock
     *   }
     * })
     * 
     */
    delete<T extends MouvementStockDeleteArgs>(args: SelectSubset<T, MouvementStockDeleteArgs<ExtArgs>>): Prisma__MouvementStockClient<$Result.GetResult<Prisma.$MouvementStockPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MouvementStock.
     * @param {MouvementStockUpdateArgs} args - Arguments to update one MouvementStock.
     * @example
     * // Update one MouvementStock
     * const mouvementStock = await prisma.mouvementStock.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MouvementStockUpdateArgs>(args: SelectSubset<T, MouvementStockUpdateArgs<ExtArgs>>): Prisma__MouvementStockClient<$Result.GetResult<Prisma.$MouvementStockPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MouvementStocks.
     * @param {MouvementStockDeleteManyArgs} args - Arguments to filter MouvementStocks to delete.
     * @example
     * // Delete a few MouvementStocks
     * const { count } = await prisma.mouvementStock.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MouvementStockDeleteManyArgs>(args?: SelectSubset<T, MouvementStockDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MouvementStocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MouvementStockUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MouvementStocks
     * const mouvementStock = await prisma.mouvementStock.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MouvementStockUpdateManyArgs>(args: SelectSubset<T, MouvementStockUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MouvementStocks and returns the data updated in the database.
     * @param {MouvementStockUpdateManyAndReturnArgs} args - Arguments to update many MouvementStocks.
     * @example
     * // Update many MouvementStocks
     * const mouvementStock = await prisma.mouvementStock.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MouvementStocks and only return the `id`
     * const mouvementStockWithIdOnly = await prisma.mouvementStock.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MouvementStockUpdateManyAndReturnArgs>(args: SelectSubset<T, MouvementStockUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MouvementStockPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MouvementStock.
     * @param {MouvementStockUpsertArgs} args - Arguments to update or create a MouvementStock.
     * @example
     * // Update or create a MouvementStock
     * const mouvementStock = await prisma.mouvementStock.upsert({
     *   create: {
     *     // ... data to create a MouvementStock
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MouvementStock we want to update
     *   }
     * })
     */
    upsert<T extends MouvementStockUpsertArgs>(args: SelectSubset<T, MouvementStockUpsertArgs<ExtArgs>>): Prisma__MouvementStockClient<$Result.GetResult<Prisma.$MouvementStockPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MouvementStocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MouvementStockCountArgs} args - Arguments to filter MouvementStocks to count.
     * @example
     * // Count the number of MouvementStocks
     * const count = await prisma.mouvementStock.count({
     *   where: {
     *     // ... the filter for the MouvementStocks we want to count
     *   }
     * })
    **/
    count<T extends MouvementStockCountArgs>(
      args?: Subset<T, MouvementStockCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MouvementStockCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MouvementStock.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MouvementStockAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MouvementStockAggregateArgs>(args: Subset<T, MouvementStockAggregateArgs>): Prisma.PrismaPromise<GetMouvementStockAggregateType<T>>

    /**
     * Group by MouvementStock.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MouvementStockGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MouvementStockGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MouvementStockGroupByArgs['orderBy'] }
        : { orderBy?: MouvementStockGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MouvementStockGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMouvementStockGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MouvementStock model
   */
  readonly fields: MouvementStockFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MouvementStock.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MouvementStockClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    article<T extends ArticleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ArticleDefaultArgs<ExtArgs>>): Prisma__ArticleClient<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MouvementStock model
   */
  interface MouvementStockFieldRefs {
    readonly id: FieldRef<"MouvementStock", 'String'>
    readonly articleId: FieldRef<"MouvementStock", 'String'>
    readonly quantite: FieldRef<"MouvementStock", 'Int'>
    readonly type: FieldRef<"MouvementStock", 'TypeMouvementStock'>
    readonly motif: FieldRef<"MouvementStock", 'String'>
    readonly createdAt: FieldRef<"MouvementStock", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MouvementStock findUnique
   */
  export type MouvementStockFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MouvementStock
     */
    select?: MouvementStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MouvementStock
     */
    omit?: MouvementStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MouvementStockInclude<ExtArgs> | null
    /**
     * Filter, which MouvementStock to fetch.
     */
    where: MouvementStockWhereUniqueInput
  }

  /**
   * MouvementStock findUniqueOrThrow
   */
  export type MouvementStockFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MouvementStock
     */
    select?: MouvementStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MouvementStock
     */
    omit?: MouvementStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MouvementStockInclude<ExtArgs> | null
    /**
     * Filter, which MouvementStock to fetch.
     */
    where: MouvementStockWhereUniqueInput
  }

  /**
   * MouvementStock findFirst
   */
  export type MouvementStockFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MouvementStock
     */
    select?: MouvementStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MouvementStock
     */
    omit?: MouvementStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MouvementStockInclude<ExtArgs> | null
    /**
     * Filter, which MouvementStock to fetch.
     */
    where?: MouvementStockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MouvementStocks to fetch.
     */
    orderBy?: MouvementStockOrderByWithRelationInput | MouvementStockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MouvementStocks.
     */
    cursor?: MouvementStockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MouvementStocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MouvementStocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MouvementStocks.
     */
    distinct?: MouvementStockScalarFieldEnum | MouvementStockScalarFieldEnum[]
  }

  /**
   * MouvementStock findFirstOrThrow
   */
  export type MouvementStockFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MouvementStock
     */
    select?: MouvementStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MouvementStock
     */
    omit?: MouvementStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MouvementStockInclude<ExtArgs> | null
    /**
     * Filter, which MouvementStock to fetch.
     */
    where?: MouvementStockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MouvementStocks to fetch.
     */
    orderBy?: MouvementStockOrderByWithRelationInput | MouvementStockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MouvementStocks.
     */
    cursor?: MouvementStockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MouvementStocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MouvementStocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MouvementStocks.
     */
    distinct?: MouvementStockScalarFieldEnum | MouvementStockScalarFieldEnum[]
  }

  /**
   * MouvementStock findMany
   */
  export type MouvementStockFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MouvementStock
     */
    select?: MouvementStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MouvementStock
     */
    omit?: MouvementStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MouvementStockInclude<ExtArgs> | null
    /**
     * Filter, which MouvementStocks to fetch.
     */
    where?: MouvementStockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MouvementStocks to fetch.
     */
    orderBy?: MouvementStockOrderByWithRelationInput | MouvementStockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MouvementStocks.
     */
    cursor?: MouvementStockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MouvementStocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MouvementStocks.
     */
    skip?: number
    distinct?: MouvementStockScalarFieldEnum | MouvementStockScalarFieldEnum[]
  }

  /**
   * MouvementStock create
   */
  export type MouvementStockCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MouvementStock
     */
    select?: MouvementStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MouvementStock
     */
    omit?: MouvementStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MouvementStockInclude<ExtArgs> | null
    /**
     * The data needed to create a MouvementStock.
     */
    data: XOR<MouvementStockCreateInput, MouvementStockUncheckedCreateInput>
  }

  /**
   * MouvementStock createMany
   */
  export type MouvementStockCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MouvementStocks.
     */
    data: MouvementStockCreateManyInput | MouvementStockCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MouvementStock createManyAndReturn
   */
  export type MouvementStockCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MouvementStock
     */
    select?: MouvementStockSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MouvementStock
     */
    omit?: MouvementStockOmit<ExtArgs> | null
    /**
     * The data used to create many MouvementStocks.
     */
    data: MouvementStockCreateManyInput | MouvementStockCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MouvementStockIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MouvementStock update
   */
  export type MouvementStockUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MouvementStock
     */
    select?: MouvementStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MouvementStock
     */
    omit?: MouvementStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MouvementStockInclude<ExtArgs> | null
    /**
     * The data needed to update a MouvementStock.
     */
    data: XOR<MouvementStockUpdateInput, MouvementStockUncheckedUpdateInput>
    /**
     * Choose, which MouvementStock to update.
     */
    where: MouvementStockWhereUniqueInput
  }

  /**
   * MouvementStock updateMany
   */
  export type MouvementStockUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MouvementStocks.
     */
    data: XOR<MouvementStockUpdateManyMutationInput, MouvementStockUncheckedUpdateManyInput>
    /**
     * Filter which MouvementStocks to update
     */
    where?: MouvementStockWhereInput
    /**
     * Limit how many MouvementStocks to update.
     */
    limit?: number
  }

  /**
   * MouvementStock updateManyAndReturn
   */
  export type MouvementStockUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MouvementStock
     */
    select?: MouvementStockSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MouvementStock
     */
    omit?: MouvementStockOmit<ExtArgs> | null
    /**
     * The data used to update MouvementStocks.
     */
    data: XOR<MouvementStockUpdateManyMutationInput, MouvementStockUncheckedUpdateManyInput>
    /**
     * Filter which MouvementStocks to update
     */
    where?: MouvementStockWhereInput
    /**
     * Limit how many MouvementStocks to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MouvementStockIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MouvementStock upsert
   */
  export type MouvementStockUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MouvementStock
     */
    select?: MouvementStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MouvementStock
     */
    omit?: MouvementStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MouvementStockInclude<ExtArgs> | null
    /**
     * The filter to search for the MouvementStock to update in case it exists.
     */
    where: MouvementStockWhereUniqueInput
    /**
     * In case the MouvementStock found by the `where` argument doesn't exist, create a new MouvementStock with this data.
     */
    create: XOR<MouvementStockCreateInput, MouvementStockUncheckedCreateInput>
    /**
     * In case the MouvementStock was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MouvementStockUpdateInput, MouvementStockUncheckedUpdateInput>
  }

  /**
   * MouvementStock delete
   */
  export type MouvementStockDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MouvementStock
     */
    select?: MouvementStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MouvementStock
     */
    omit?: MouvementStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MouvementStockInclude<ExtArgs> | null
    /**
     * Filter which MouvementStock to delete.
     */
    where: MouvementStockWhereUniqueInput
  }

  /**
   * MouvementStock deleteMany
   */
  export type MouvementStockDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MouvementStocks to delete
     */
    where?: MouvementStockWhereInput
    /**
     * Limit how many MouvementStocks to delete.
     */
    limit?: number
  }

  /**
   * MouvementStock without action
   */
  export type MouvementStockDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MouvementStock
     */
    select?: MouvementStockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MouvementStock
     */
    omit?: MouvementStockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MouvementStockInclude<ExtArgs> | null
  }


  /**
   * Model CommandeFournisseur
   */

  export type AggregateCommandeFournisseur = {
    _count: CommandeFournisseurCountAggregateOutputType | null
    _min: CommandeFournisseurMinAggregateOutputType | null
    _max: CommandeFournisseurMaxAggregateOutputType | null
  }

  export type CommandeFournisseurMinAggregateOutputType = {
    id: string | null
    fournisseurId: string | null
    statut: $Enums.StatutCommandeFournisseur | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CommandeFournisseurMaxAggregateOutputType = {
    id: string | null
    fournisseurId: string | null
    statut: $Enums.StatutCommandeFournisseur | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CommandeFournisseurCountAggregateOutputType = {
    id: number
    fournisseurId: number
    statut: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CommandeFournisseurMinAggregateInputType = {
    id?: true
    fournisseurId?: true
    statut?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CommandeFournisseurMaxAggregateInputType = {
    id?: true
    fournisseurId?: true
    statut?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CommandeFournisseurCountAggregateInputType = {
    id?: true
    fournisseurId?: true
    statut?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CommandeFournisseurAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CommandeFournisseur to aggregate.
     */
    where?: CommandeFournisseurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommandeFournisseurs to fetch.
     */
    orderBy?: CommandeFournisseurOrderByWithRelationInput | CommandeFournisseurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CommandeFournisseurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommandeFournisseurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommandeFournisseurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CommandeFournisseurs
    **/
    _count?: true | CommandeFournisseurCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CommandeFournisseurMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CommandeFournisseurMaxAggregateInputType
  }

  export type GetCommandeFournisseurAggregateType<T extends CommandeFournisseurAggregateArgs> = {
        [P in keyof T & keyof AggregateCommandeFournisseur]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCommandeFournisseur[P]>
      : GetScalarType<T[P], AggregateCommandeFournisseur[P]>
  }




  export type CommandeFournisseurGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommandeFournisseurWhereInput
    orderBy?: CommandeFournisseurOrderByWithAggregationInput | CommandeFournisseurOrderByWithAggregationInput[]
    by: CommandeFournisseurScalarFieldEnum[] | CommandeFournisseurScalarFieldEnum
    having?: CommandeFournisseurScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CommandeFournisseurCountAggregateInputType | true
    _min?: CommandeFournisseurMinAggregateInputType
    _max?: CommandeFournisseurMaxAggregateInputType
  }

  export type CommandeFournisseurGroupByOutputType = {
    id: string
    fournisseurId: string
    statut: $Enums.StatutCommandeFournisseur
    createdAt: Date
    updatedAt: Date
    _count: CommandeFournisseurCountAggregateOutputType | null
    _min: CommandeFournisseurMinAggregateOutputType | null
    _max: CommandeFournisseurMaxAggregateOutputType | null
  }

  type GetCommandeFournisseurGroupByPayload<T extends CommandeFournisseurGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CommandeFournisseurGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CommandeFournisseurGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CommandeFournisseurGroupByOutputType[P]>
            : GetScalarType<T[P], CommandeFournisseurGroupByOutputType[P]>
        }
      >
    >


  export type CommandeFournisseurSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fournisseurId?: boolean
    statut?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    fournisseur?: boolean | FournisseurDefaultArgs<ExtArgs>
    lignes?: boolean | CommandeFournisseur$lignesArgs<ExtArgs>
    _count?: boolean | CommandeFournisseurCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["commandeFournisseur"]>

  export type CommandeFournisseurSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fournisseurId?: boolean
    statut?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    fournisseur?: boolean | FournisseurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["commandeFournisseur"]>

  export type CommandeFournisseurSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fournisseurId?: boolean
    statut?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    fournisseur?: boolean | FournisseurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["commandeFournisseur"]>

  export type CommandeFournisseurSelectScalar = {
    id?: boolean
    fournisseurId?: boolean
    statut?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CommandeFournisseurOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "fournisseurId" | "statut" | "createdAt" | "updatedAt", ExtArgs["result"]["commandeFournisseur"]>
  export type CommandeFournisseurInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fournisseur?: boolean | FournisseurDefaultArgs<ExtArgs>
    lignes?: boolean | CommandeFournisseur$lignesArgs<ExtArgs>
    _count?: boolean | CommandeFournisseurCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CommandeFournisseurIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fournisseur?: boolean | FournisseurDefaultArgs<ExtArgs>
  }
  export type CommandeFournisseurIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fournisseur?: boolean | FournisseurDefaultArgs<ExtArgs>
  }

  export type $CommandeFournisseurPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CommandeFournisseur"
    objects: {
      fournisseur: Prisma.$FournisseurPayload<ExtArgs>
      lignes: Prisma.$LigneCommandeFournisseurPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      fournisseurId: string
      statut: $Enums.StatutCommandeFournisseur
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["commandeFournisseur"]>
    composites: {}
  }

  type CommandeFournisseurGetPayload<S extends boolean | null | undefined | CommandeFournisseurDefaultArgs> = $Result.GetResult<Prisma.$CommandeFournisseurPayload, S>

  type CommandeFournisseurCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CommandeFournisseurFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CommandeFournisseurCountAggregateInputType | true
    }

  export interface CommandeFournisseurDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CommandeFournisseur'], meta: { name: 'CommandeFournisseur' } }
    /**
     * Find zero or one CommandeFournisseur that matches the filter.
     * @param {CommandeFournisseurFindUniqueArgs} args - Arguments to find a CommandeFournisseur
     * @example
     * // Get one CommandeFournisseur
     * const commandeFournisseur = await prisma.commandeFournisseur.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CommandeFournisseurFindUniqueArgs>(args: SelectSubset<T, CommandeFournisseurFindUniqueArgs<ExtArgs>>): Prisma__CommandeFournisseurClient<$Result.GetResult<Prisma.$CommandeFournisseurPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CommandeFournisseur that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CommandeFournisseurFindUniqueOrThrowArgs} args - Arguments to find a CommandeFournisseur
     * @example
     * // Get one CommandeFournisseur
     * const commandeFournisseur = await prisma.commandeFournisseur.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CommandeFournisseurFindUniqueOrThrowArgs>(args: SelectSubset<T, CommandeFournisseurFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CommandeFournisseurClient<$Result.GetResult<Prisma.$CommandeFournisseurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CommandeFournisseur that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommandeFournisseurFindFirstArgs} args - Arguments to find a CommandeFournisseur
     * @example
     * // Get one CommandeFournisseur
     * const commandeFournisseur = await prisma.commandeFournisseur.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CommandeFournisseurFindFirstArgs>(args?: SelectSubset<T, CommandeFournisseurFindFirstArgs<ExtArgs>>): Prisma__CommandeFournisseurClient<$Result.GetResult<Prisma.$CommandeFournisseurPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CommandeFournisseur that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommandeFournisseurFindFirstOrThrowArgs} args - Arguments to find a CommandeFournisseur
     * @example
     * // Get one CommandeFournisseur
     * const commandeFournisseur = await prisma.commandeFournisseur.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CommandeFournisseurFindFirstOrThrowArgs>(args?: SelectSubset<T, CommandeFournisseurFindFirstOrThrowArgs<ExtArgs>>): Prisma__CommandeFournisseurClient<$Result.GetResult<Prisma.$CommandeFournisseurPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CommandeFournisseurs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommandeFournisseurFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CommandeFournisseurs
     * const commandeFournisseurs = await prisma.commandeFournisseur.findMany()
     * 
     * // Get first 10 CommandeFournisseurs
     * const commandeFournisseurs = await prisma.commandeFournisseur.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const commandeFournisseurWithIdOnly = await prisma.commandeFournisseur.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CommandeFournisseurFindManyArgs>(args?: SelectSubset<T, CommandeFournisseurFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommandeFournisseurPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CommandeFournisseur.
     * @param {CommandeFournisseurCreateArgs} args - Arguments to create a CommandeFournisseur.
     * @example
     * // Create one CommandeFournisseur
     * const CommandeFournisseur = await prisma.commandeFournisseur.create({
     *   data: {
     *     // ... data to create a CommandeFournisseur
     *   }
     * })
     * 
     */
    create<T extends CommandeFournisseurCreateArgs>(args: SelectSubset<T, CommandeFournisseurCreateArgs<ExtArgs>>): Prisma__CommandeFournisseurClient<$Result.GetResult<Prisma.$CommandeFournisseurPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CommandeFournisseurs.
     * @param {CommandeFournisseurCreateManyArgs} args - Arguments to create many CommandeFournisseurs.
     * @example
     * // Create many CommandeFournisseurs
     * const commandeFournisseur = await prisma.commandeFournisseur.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CommandeFournisseurCreateManyArgs>(args?: SelectSubset<T, CommandeFournisseurCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CommandeFournisseurs and returns the data saved in the database.
     * @param {CommandeFournisseurCreateManyAndReturnArgs} args - Arguments to create many CommandeFournisseurs.
     * @example
     * // Create many CommandeFournisseurs
     * const commandeFournisseur = await prisma.commandeFournisseur.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CommandeFournisseurs and only return the `id`
     * const commandeFournisseurWithIdOnly = await prisma.commandeFournisseur.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CommandeFournisseurCreateManyAndReturnArgs>(args?: SelectSubset<T, CommandeFournisseurCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommandeFournisseurPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CommandeFournisseur.
     * @param {CommandeFournisseurDeleteArgs} args - Arguments to delete one CommandeFournisseur.
     * @example
     * // Delete one CommandeFournisseur
     * const CommandeFournisseur = await prisma.commandeFournisseur.delete({
     *   where: {
     *     // ... filter to delete one CommandeFournisseur
     *   }
     * })
     * 
     */
    delete<T extends CommandeFournisseurDeleteArgs>(args: SelectSubset<T, CommandeFournisseurDeleteArgs<ExtArgs>>): Prisma__CommandeFournisseurClient<$Result.GetResult<Prisma.$CommandeFournisseurPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CommandeFournisseur.
     * @param {CommandeFournisseurUpdateArgs} args - Arguments to update one CommandeFournisseur.
     * @example
     * // Update one CommandeFournisseur
     * const commandeFournisseur = await prisma.commandeFournisseur.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CommandeFournisseurUpdateArgs>(args: SelectSubset<T, CommandeFournisseurUpdateArgs<ExtArgs>>): Prisma__CommandeFournisseurClient<$Result.GetResult<Prisma.$CommandeFournisseurPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CommandeFournisseurs.
     * @param {CommandeFournisseurDeleteManyArgs} args - Arguments to filter CommandeFournisseurs to delete.
     * @example
     * // Delete a few CommandeFournisseurs
     * const { count } = await prisma.commandeFournisseur.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CommandeFournisseurDeleteManyArgs>(args?: SelectSubset<T, CommandeFournisseurDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CommandeFournisseurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommandeFournisseurUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CommandeFournisseurs
     * const commandeFournisseur = await prisma.commandeFournisseur.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CommandeFournisseurUpdateManyArgs>(args: SelectSubset<T, CommandeFournisseurUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CommandeFournisseurs and returns the data updated in the database.
     * @param {CommandeFournisseurUpdateManyAndReturnArgs} args - Arguments to update many CommandeFournisseurs.
     * @example
     * // Update many CommandeFournisseurs
     * const commandeFournisseur = await prisma.commandeFournisseur.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CommandeFournisseurs and only return the `id`
     * const commandeFournisseurWithIdOnly = await prisma.commandeFournisseur.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CommandeFournisseurUpdateManyAndReturnArgs>(args: SelectSubset<T, CommandeFournisseurUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommandeFournisseurPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CommandeFournisseur.
     * @param {CommandeFournisseurUpsertArgs} args - Arguments to update or create a CommandeFournisseur.
     * @example
     * // Update or create a CommandeFournisseur
     * const commandeFournisseur = await prisma.commandeFournisseur.upsert({
     *   create: {
     *     // ... data to create a CommandeFournisseur
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CommandeFournisseur we want to update
     *   }
     * })
     */
    upsert<T extends CommandeFournisseurUpsertArgs>(args: SelectSubset<T, CommandeFournisseurUpsertArgs<ExtArgs>>): Prisma__CommandeFournisseurClient<$Result.GetResult<Prisma.$CommandeFournisseurPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CommandeFournisseurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommandeFournisseurCountArgs} args - Arguments to filter CommandeFournisseurs to count.
     * @example
     * // Count the number of CommandeFournisseurs
     * const count = await prisma.commandeFournisseur.count({
     *   where: {
     *     // ... the filter for the CommandeFournisseurs we want to count
     *   }
     * })
    **/
    count<T extends CommandeFournisseurCountArgs>(
      args?: Subset<T, CommandeFournisseurCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CommandeFournisseurCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CommandeFournisseur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommandeFournisseurAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CommandeFournisseurAggregateArgs>(args: Subset<T, CommandeFournisseurAggregateArgs>): Prisma.PrismaPromise<GetCommandeFournisseurAggregateType<T>>

    /**
     * Group by CommandeFournisseur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommandeFournisseurGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CommandeFournisseurGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CommandeFournisseurGroupByArgs['orderBy'] }
        : { orderBy?: CommandeFournisseurGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CommandeFournisseurGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCommandeFournisseurGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CommandeFournisseur model
   */
  readonly fields: CommandeFournisseurFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CommandeFournisseur.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CommandeFournisseurClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    fournisseur<T extends FournisseurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FournisseurDefaultArgs<ExtArgs>>): Prisma__FournisseurClient<$Result.GetResult<Prisma.$FournisseurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    lignes<T extends CommandeFournisseur$lignesArgs<ExtArgs> = {}>(args?: Subset<T, CommandeFournisseur$lignesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LigneCommandeFournisseurPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CommandeFournisseur model
   */
  interface CommandeFournisseurFieldRefs {
    readonly id: FieldRef<"CommandeFournisseur", 'String'>
    readonly fournisseurId: FieldRef<"CommandeFournisseur", 'String'>
    readonly statut: FieldRef<"CommandeFournisseur", 'StatutCommandeFournisseur'>
    readonly createdAt: FieldRef<"CommandeFournisseur", 'DateTime'>
    readonly updatedAt: FieldRef<"CommandeFournisseur", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CommandeFournisseur findUnique
   */
  export type CommandeFournisseurFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeFournisseur
     */
    select?: CommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeFournisseur
     */
    omit?: CommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeFournisseurInclude<ExtArgs> | null
    /**
     * Filter, which CommandeFournisseur to fetch.
     */
    where: CommandeFournisseurWhereUniqueInput
  }

  /**
   * CommandeFournisseur findUniqueOrThrow
   */
  export type CommandeFournisseurFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeFournisseur
     */
    select?: CommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeFournisseur
     */
    omit?: CommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeFournisseurInclude<ExtArgs> | null
    /**
     * Filter, which CommandeFournisseur to fetch.
     */
    where: CommandeFournisseurWhereUniqueInput
  }

  /**
   * CommandeFournisseur findFirst
   */
  export type CommandeFournisseurFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeFournisseur
     */
    select?: CommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeFournisseur
     */
    omit?: CommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeFournisseurInclude<ExtArgs> | null
    /**
     * Filter, which CommandeFournisseur to fetch.
     */
    where?: CommandeFournisseurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommandeFournisseurs to fetch.
     */
    orderBy?: CommandeFournisseurOrderByWithRelationInput | CommandeFournisseurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CommandeFournisseurs.
     */
    cursor?: CommandeFournisseurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommandeFournisseurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommandeFournisseurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CommandeFournisseurs.
     */
    distinct?: CommandeFournisseurScalarFieldEnum | CommandeFournisseurScalarFieldEnum[]
  }

  /**
   * CommandeFournisseur findFirstOrThrow
   */
  export type CommandeFournisseurFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeFournisseur
     */
    select?: CommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeFournisseur
     */
    omit?: CommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeFournisseurInclude<ExtArgs> | null
    /**
     * Filter, which CommandeFournisseur to fetch.
     */
    where?: CommandeFournisseurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommandeFournisseurs to fetch.
     */
    orderBy?: CommandeFournisseurOrderByWithRelationInput | CommandeFournisseurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CommandeFournisseurs.
     */
    cursor?: CommandeFournisseurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommandeFournisseurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommandeFournisseurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CommandeFournisseurs.
     */
    distinct?: CommandeFournisseurScalarFieldEnum | CommandeFournisseurScalarFieldEnum[]
  }

  /**
   * CommandeFournisseur findMany
   */
  export type CommandeFournisseurFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeFournisseur
     */
    select?: CommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeFournisseur
     */
    omit?: CommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeFournisseurInclude<ExtArgs> | null
    /**
     * Filter, which CommandeFournisseurs to fetch.
     */
    where?: CommandeFournisseurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommandeFournisseurs to fetch.
     */
    orderBy?: CommandeFournisseurOrderByWithRelationInput | CommandeFournisseurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CommandeFournisseurs.
     */
    cursor?: CommandeFournisseurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommandeFournisseurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommandeFournisseurs.
     */
    skip?: number
    distinct?: CommandeFournisseurScalarFieldEnum | CommandeFournisseurScalarFieldEnum[]
  }

  /**
   * CommandeFournisseur create
   */
  export type CommandeFournisseurCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeFournisseur
     */
    select?: CommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeFournisseur
     */
    omit?: CommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeFournisseurInclude<ExtArgs> | null
    /**
     * The data needed to create a CommandeFournisseur.
     */
    data: XOR<CommandeFournisseurCreateInput, CommandeFournisseurUncheckedCreateInput>
  }

  /**
   * CommandeFournisseur createMany
   */
  export type CommandeFournisseurCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CommandeFournisseurs.
     */
    data: CommandeFournisseurCreateManyInput | CommandeFournisseurCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CommandeFournisseur createManyAndReturn
   */
  export type CommandeFournisseurCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeFournisseur
     */
    select?: CommandeFournisseurSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeFournisseur
     */
    omit?: CommandeFournisseurOmit<ExtArgs> | null
    /**
     * The data used to create many CommandeFournisseurs.
     */
    data: CommandeFournisseurCreateManyInput | CommandeFournisseurCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeFournisseurIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CommandeFournisseur update
   */
  export type CommandeFournisseurUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeFournisseur
     */
    select?: CommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeFournisseur
     */
    omit?: CommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeFournisseurInclude<ExtArgs> | null
    /**
     * The data needed to update a CommandeFournisseur.
     */
    data: XOR<CommandeFournisseurUpdateInput, CommandeFournisseurUncheckedUpdateInput>
    /**
     * Choose, which CommandeFournisseur to update.
     */
    where: CommandeFournisseurWhereUniqueInput
  }

  /**
   * CommandeFournisseur updateMany
   */
  export type CommandeFournisseurUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CommandeFournisseurs.
     */
    data: XOR<CommandeFournisseurUpdateManyMutationInput, CommandeFournisseurUncheckedUpdateManyInput>
    /**
     * Filter which CommandeFournisseurs to update
     */
    where?: CommandeFournisseurWhereInput
    /**
     * Limit how many CommandeFournisseurs to update.
     */
    limit?: number
  }

  /**
   * CommandeFournisseur updateManyAndReturn
   */
  export type CommandeFournisseurUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeFournisseur
     */
    select?: CommandeFournisseurSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeFournisseur
     */
    omit?: CommandeFournisseurOmit<ExtArgs> | null
    /**
     * The data used to update CommandeFournisseurs.
     */
    data: XOR<CommandeFournisseurUpdateManyMutationInput, CommandeFournisseurUncheckedUpdateManyInput>
    /**
     * Filter which CommandeFournisseurs to update
     */
    where?: CommandeFournisseurWhereInput
    /**
     * Limit how many CommandeFournisseurs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeFournisseurIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CommandeFournisseur upsert
   */
  export type CommandeFournisseurUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeFournisseur
     */
    select?: CommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeFournisseur
     */
    omit?: CommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeFournisseurInclude<ExtArgs> | null
    /**
     * The filter to search for the CommandeFournisseur to update in case it exists.
     */
    where: CommandeFournisseurWhereUniqueInput
    /**
     * In case the CommandeFournisseur found by the `where` argument doesn't exist, create a new CommandeFournisseur with this data.
     */
    create: XOR<CommandeFournisseurCreateInput, CommandeFournisseurUncheckedCreateInput>
    /**
     * In case the CommandeFournisseur was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CommandeFournisseurUpdateInput, CommandeFournisseurUncheckedUpdateInput>
  }

  /**
   * CommandeFournisseur delete
   */
  export type CommandeFournisseurDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeFournisseur
     */
    select?: CommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeFournisseur
     */
    omit?: CommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeFournisseurInclude<ExtArgs> | null
    /**
     * Filter which CommandeFournisseur to delete.
     */
    where: CommandeFournisseurWhereUniqueInput
  }

  /**
   * CommandeFournisseur deleteMany
   */
  export type CommandeFournisseurDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CommandeFournisseurs to delete
     */
    where?: CommandeFournisseurWhereInput
    /**
     * Limit how many CommandeFournisseurs to delete.
     */
    limit?: number
  }

  /**
   * CommandeFournisseur.lignes
   */
  export type CommandeFournisseur$lignesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeFournisseur
     */
    select?: LigneCommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeFournisseur
     */
    omit?: LigneCommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeFournisseurInclude<ExtArgs> | null
    where?: LigneCommandeFournisseurWhereInput
    orderBy?: LigneCommandeFournisseurOrderByWithRelationInput | LigneCommandeFournisseurOrderByWithRelationInput[]
    cursor?: LigneCommandeFournisseurWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LigneCommandeFournisseurScalarFieldEnum | LigneCommandeFournisseurScalarFieldEnum[]
  }

  /**
   * CommandeFournisseur without action
   */
  export type CommandeFournisseurDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeFournisseur
     */
    select?: CommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeFournisseur
     */
    omit?: CommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeFournisseurInclude<ExtArgs> | null
  }


  /**
   * Model LigneCommandeFournisseur
   */

  export type AggregateLigneCommandeFournisseur = {
    _count: LigneCommandeFournisseurCountAggregateOutputType | null
    _avg: LigneCommandeFournisseurAvgAggregateOutputType | null
    _sum: LigneCommandeFournisseurSumAggregateOutputType | null
    _min: LigneCommandeFournisseurMinAggregateOutputType | null
    _max: LigneCommandeFournisseurMaxAggregateOutputType | null
  }

  export type LigneCommandeFournisseurAvgAggregateOutputType = {
    quantite: number | null
    prixUnitaire: Decimal | null
  }

  export type LigneCommandeFournisseurSumAggregateOutputType = {
    quantite: number | null
    prixUnitaire: Decimal | null
  }

  export type LigneCommandeFournisseurMinAggregateOutputType = {
    id: string | null
    commandeId: string | null
    articleId: string | null
    quantite: number | null
    prixUnitaire: Decimal | null
  }

  export type LigneCommandeFournisseurMaxAggregateOutputType = {
    id: string | null
    commandeId: string | null
    articleId: string | null
    quantite: number | null
    prixUnitaire: Decimal | null
  }

  export type LigneCommandeFournisseurCountAggregateOutputType = {
    id: number
    commandeId: number
    articleId: number
    quantite: number
    prixUnitaire: number
    _all: number
  }


  export type LigneCommandeFournisseurAvgAggregateInputType = {
    quantite?: true
    prixUnitaire?: true
  }

  export type LigneCommandeFournisseurSumAggregateInputType = {
    quantite?: true
    prixUnitaire?: true
  }

  export type LigneCommandeFournisseurMinAggregateInputType = {
    id?: true
    commandeId?: true
    articleId?: true
    quantite?: true
    prixUnitaire?: true
  }

  export type LigneCommandeFournisseurMaxAggregateInputType = {
    id?: true
    commandeId?: true
    articleId?: true
    quantite?: true
    prixUnitaire?: true
  }

  export type LigneCommandeFournisseurCountAggregateInputType = {
    id?: true
    commandeId?: true
    articleId?: true
    quantite?: true
    prixUnitaire?: true
    _all?: true
  }

  export type LigneCommandeFournisseurAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LigneCommandeFournisseur to aggregate.
     */
    where?: LigneCommandeFournisseurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LigneCommandeFournisseurs to fetch.
     */
    orderBy?: LigneCommandeFournisseurOrderByWithRelationInput | LigneCommandeFournisseurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LigneCommandeFournisseurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LigneCommandeFournisseurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LigneCommandeFournisseurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LigneCommandeFournisseurs
    **/
    _count?: true | LigneCommandeFournisseurCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LigneCommandeFournisseurAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LigneCommandeFournisseurSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LigneCommandeFournisseurMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LigneCommandeFournisseurMaxAggregateInputType
  }

  export type GetLigneCommandeFournisseurAggregateType<T extends LigneCommandeFournisseurAggregateArgs> = {
        [P in keyof T & keyof AggregateLigneCommandeFournisseur]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLigneCommandeFournisseur[P]>
      : GetScalarType<T[P], AggregateLigneCommandeFournisseur[P]>
  }




  export type LigneCommandeFournisseurGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LigneCommandeFournisseurWhereInput
    orderBy?: LigneCommandeFournisseurOrderByWithAggregationInput | LigneCommandeFournisseurOrderByWithAggregationInput[]
    by: LigneCommandeFournisseurScalarFieldEnum[] | LigneCommandeFournisseurScalarFieldEnum
    having?: LigneCommandeFournisseurScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LigneCommandeFournisseurCountAggregateInputType | true
    _avg?: LigneCommandeFournisseurAvgAggregateInputType
    _sum?: LigneCommandeFournisseurSumAggregateInputType
    _min?: LigneCommandeFournisseurMinAggregateInputType
    _max?: LigneCommandeFournisseurMaxAggregateInputType
  }

  export type LigneCommandeFournisseurGroupByOutputType = {
    id: string
    commandeId: string
    articleId: string
    quantite: number
    prixUnitaire: Decimal | null
    _count: LigneCommandeFournisseurCountAggregateOutputType | null
    _avg: LigneCommandeFournisseurAvgAggregateOutputType | null
    _sum: LigneCommandeFournisseurSumAggregateOutputType | null
    _min: LigneCommandeFournisseurMinAggregateOutputType | null
    _max: LigneCommandeFournisseurMaxAggregateOutputType | null
  }

  type GetLigneCommandeFournisseurGroupByPayload<T extends LigneCommandeFournisseurGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LigneCommandeFournisseurGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LigneCommandeFournisseurGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LigneCommandeFournisseurGroupByOutputType[P]>
            : GetScalarType<T[P], LigneCommandeFournisseurGroupByOutputType[P]>
        }
      >
    >


  export type LigneCommandeFournisseurSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    commandeId?: boolean
    articleId?: boolean
    quantite?: boolean
    prixUnitaire?: boolean
    commande?: boolean | CommandeFournisseurDefaultArgs<ExtArgs>
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ligneCommandeFournisseur"]>

  export type LigneCommandeFournisseurSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    commandeId?: boolean
    articleId?: boolean
    quantite?: boolean
    prixUnitaire?: boolean
    commande?: boolean | CommandeFournisseurDefaultArgs<ExtArgs>
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ligneCommandeFournisseur"]>

  export type LigneCommandeFournisseurSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    commandeId?: boolean
    articleId?: boolean
    quantite?: boolean
    prixUnitaire?: boolean
    commande?: boolean | CommandeFournisseurDefaultArgs<ExtArgs>
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ligneCommandeFournisseur"]>

  export type LigneCommandeFournisseurSelectScalar = {
    id?: boolean
    commandeId?: boolean
    articleId?: boolean
    quantite?: boolean
    prixUnitaire?: boolean
  }

  export type LigneCommandeFournisseurOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "commandeId" | "articleId" | "quantite" | "prixUnitaire", ExtArgs["result"]["ligneCommandeFournisseur"]>
  export type LigneCommandeFournisseurInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    commande?: boolean | CommandeFournisseurDefaultArgs<ExtArgs>
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }
  export type LigneCommandeFournisseurIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    commande?: boolean | CommandeFournisseurDefaultArgs<ExtArgs>
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }
  export type LigneCommandeFournisseurIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    commande?: boolean | CommandeFournisseurDefaultArgs<ExtArgs>
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }

  export type $LigneCommandeFournisseurPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LigneCommandeFournisseur"
    objects: {
      commande: Prisma.$CommandeFournisseurPayload<ExtArgs>
      article: Prisma.$ArticlePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      commandeId: string
      articleId: string
      quantite: number
      prixUnitaire: Prisma.Decimal | null
    }, ExtArgs["result"]["ligneCommandeFournisseur"]>
    composites: {}
  }

  type LigneCommandeFournisseurGetPayload<S extends boolean | null | undefined | LigneCommandeFournisseurDefaultArgs> = $Result.GetResult<Prisma.$LigneCommandeFournisseurPayload, S>

  type LigneCommandeFournisseurCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LigneCommandeFournisseurFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LigneCommandeFournisseurCountAggregateInputType | true
    }

  export interface LigneCommandeFournisseurDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LigneCommandeFournisseur'], meta: { name: 'LigneCommandeFournisseur' } }
    /**
     * Find zero or one LigneCommandeFournisseur that matches the filter.
     * @param {LigneCommandeFournisseurFindUniqueArgs} args - Arguments to find a LigneCommandeFournisseur
     * @example
     * // Get one LigneCommandeFournisseur
     * const ligneCommandeFournisseur = await prisma.ligneCommandeFournisseur.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LigneCommandeFournisseurFindUniqueArgs>(args: SelectSubset<T, LigneCommandeFournisseurFindUniqueArgs<ExtArgs>>): Prisma__LigneCommandeFournisseurClient<$Result.GetResult<Prisma.$LigneCommandeFournisseurPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LigneCommandeFournisseur that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LigneCommandeFournisseurFindUniqueOrThrowArgs} args - Arguments to find a LigneCommandeFournisseur
     * @example
     * // Get one LigneCommandeFournisseur
     * const ligneCommandeFournisseur = await prisma.ligneCommandeFournisseur.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LigneCommandeFournisseurFindUniqueOrThrowArgs>(args: SelectSubset<T, LigneCommandeFournisseurFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LigneCommandeFournisseurClient<$Result.GetResult<Prisma.$LigneCommandeFournisseurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LigneCommandeFournisseur that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LigneCommandeFournisseurFindFirstArgs} args - Arguments to find a LigneCommandeFournisseur
     * @example
     * // Get one LigneCommandeFournisseur
     * const ligneCommandeFournisseur = await prisma.ligneCommandeFournisseur.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LigneCommandeFournisseurFindFirstArgs>(args?: SelectSubset<T, LigneCommandeFournisseurFindFirstArgs<ExtArgs>>): Prisma__LigneCommandeFournisseurClient<$Result.GetResult<Prisma.$LigneCommandeFournisseurPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LigneCommandeFournisseur that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LigneCommandeFournisseurFindFirstOrThrowArgs} args - Arguments to find a LigneCommandeFournisseur
     * @example
     * // Get one LigneCommandeFournisseur
     * const ligneCommandeFournisseur = await prisma.ligneCommandeFournisseur.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LigneCommandeFournisseurFindFirstOrThrowArgs>(args?: SelectSubset<T, LigneCommandeFournisseurFindFirstOrThrowArgs<ExtArgs>>): Prisma__LigneCommandeFournisseurClient<$Result.GetResult<Prisma.$LigneCommandeFournisseurPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LigneCommandeFournisseurs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LigneCommandeFournisseurFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LigneCommandeFournisseurs
     * const ligneCommandeFournisseurs = await prisma.ligneCommandeFournisseur.findMany()
     * 
     * // Get first 10 LigneCommandeFournisseurs
     * const ligneCommandeFournisseurs = await prisma.ligneCommandeFournisseur.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const ligneCommandeFournisseurWithIdOnly = await prisma.ligneCommandeFournisseur.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LigneCommandeFournisseurFindManyArgs>(args?: SelectSubset<T, LigneCommandeFournisseurFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LigneCommandeFournisseurPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LigneCommandeFournisseur.
     * @param {LigneCommandeFournisseurCreateArgs} args - Arguments to create a LigneCommandeFournisseur.
     * @example
     * // Create one LigneCommandeFournisseur
     * const LigneCommandeFournisseur = await prisma.ligneCommandeFournisseur.create({
     *   data: {
     *     // ... data to create a LigneCommandeFournisseur
     *   }
     * })
     * 
     */
    create<T extends LigneCommandeFournisseurCreateArgs>(args: SelectSubset<T, LigneCommandeFournisseurCreateArgs<ExtArgs>>): Prisma__LigneCommandeFournisseurClient<$Result.GetResult<Prisma.$LigneCommandeFournisseurPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LigneCommandeFournisseurs.
     * @param {LigneCommandeFournisseurCreateManyArgs} args - Arguments to create many LigneCommandeFournisseurs.
     * @example
     * // Create many LigneCommandeFournisseurs
     * const ligneCommandeFournisseur = await prisma.ligneCommandeFournisseur.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LigneCommandeFournisseurCreateManyArgs>(args?: SelectSubset<T, LigneCommandeFournisseurCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LigneCommandeFournisseurs and returns the data saved in the database.
     * @param {LigneCommandeFournisseurCreateManyAndReturnArgs} args - Arguments to create many LigneCommandeFournisseurs.
     * @example
     * // Create many LigneCommandeFournisseurs
     * const ligneCommandeFournisseur = await prisma.ligneCommandeFournisseur.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LigneCommandeFournisseurs and only return the `id`
     * const ligneCommandeFournisseurWithIdOnly = await prisma.ligneCommandeFournisseur.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LigneCommandeFournisseurCreateManyAndReturnArgs>(args?: SelectSubset<T, LigneCommandeFournisseurCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LigneCommandeFournisseurPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LigneCommandeFournisseur.
     * @param {LigneCommandeFournisseurDeleteArgs} args - Arguments to delete one LigneCommandeFournisseur.
     * @example
     * // Delete one LigneCommandeFournisseur
     * const LigneCommandeFournisseur = await prisma.ligneCommandeFournisseur.delete({
     *   where: {
     *     // ... filter to delete one LigneCommandeFournisseur
     *   }
     * })
     * 
     */
    delete<T extends LigneCommandeFournisseurDeleteArgs>(args: SelectSubset<T, LigneCommandeFournisseurDeleteArgs<ExtArgs>>): Prisma__LigneCommandeFournisseurClient<$Result.GetResult<Prisma.$LigneCommandeFournisseurPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LigneCommandeFournisseur.
     * @param {LigneCommandeFournisseurUpdateArgs} args - Arguments to update one LigneCommandeFournisseur.
     * @example
     * // Update one LigneCommandeFournisseur
     * const ligneCommandeFournisseur = await prisma.ligneCommandeFournisseur.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LigneCommandeFournisseurUpdateArgs>(args: SelectSubset<T, LigneCommandeFournisseurUpdateArgs<ExtArgs>>): Prisma__LigneCommandeFournisseurClient<$Result.GetResult<Prisma.$LigneCommandeFournisseurPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LigneCommandeFournisseurs.
     * @param {LigneCommandeFournisseurDeleteManyArgs} args - Arguments to filter LigneCommandeFournisseurs to delete.
     * @example
     * // Delete a few LigneCommandeFournisseurs
     * const { count } = await prisma.ligneCommandeFournisseur.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LigneCommandeFournisseurDeleteManyArgs>(args?: SelectSubset<T, LigneCommandeFournisseurDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LigneCommandeFournisseurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LigneCommandeFournisseurUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LigneCommandeFournisseurs
     * const ligneCommandeFournisseur = await prisma.ligneCommandeFournisseur.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LigneCommandeFournisseurUpdateManyArgs>(args: SelectSubset<T, LigneCommandeFournisseurUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LigneCommandeFournisseurs and returns the data updated in the database.
     * @param {LigneCommandeFournisseurUpdateManyAndReturnArgs} args - Arguments to update many LigneCommandeFournisseurs.
     * @example
     * // Update many LigneCommandeFournisseurs
     * const ligneCommandeFournisseur = await prisma.ligneCommandeFournisseur.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LigneCommandeFournisseurs and only return the `id`
     * const ligneCommandeFournisseurWithIdOnly = await prisma.ligneCommandeFournisseur.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LigneCommandeFournisseurUpdateManyAndReturnArgs>(args: SelectSubset<T, LigneCommandeFournisseurUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LigneCommandeFournisseurPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LigneCommandeFournisseur.
     * @param {LigneCommandeFournisseurUpsertArgs} args - Arguments to update or create a LigneCommandeFournisseur.
     * @example
     * // Update or create a LigneCommandeFournisseur
     * const ligneCommandeFournisseur = await prisma.ligneCommandeFournisseur.upsert({
     *   create: {
     *     // ... data to create a LigneCommandeFournisseur
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LigneCommandeFournisseur we want to update
     *   }
     * })
     */
    upsert<T extends LigneCommandeFournisseurUpsertArgs>(args: SelectSubset<T, LigneCommandeFournisseurUpsertArgs<ExtArgs>>): Prisma__LigneCommandeFournisseurClient<$Result.GetResult<Prisma.$LigneCommandeFournisseurPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LigneCommandeFournisseurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LigneCommandeFournisseurCountArgs} args - Arguments to filter LigneCommandeFournisseurs to count.
     * @example
     * // Count the number of LigneCommandeFournisseurs
     * const count = await prisma.ligneCommandeFournisseur.count({
     *   where: {
     *     // ... the filter for the LigneCommandeFournisseurs we want to count
     *   }
     * })
    **/
    count<T extends LigneCommandeFournisseurCountArgs>(
      args?: Subset<T, LigneCommandeFournisseurCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LigneCommandeFournisseurCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LigneCommandeFournisseur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LigneCommandeFournisseurAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LigneCommandeFournisseurAggregateArgs>(args: Subset<T, LigneCommandeFournisseurAggregateArgs>): Prisma.PrismaPromise<GetLigneCommandeFournisseurAggregateType<T>>

    /**
     * Group by LigneCommandeFournisseur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LigneCommandeFournisseurGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LigneCommandeFournisseurGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LigneCommandeFournisseurGroupByArgs['orderBy'] }
        : { orderBy?: LigneCommandeFournisseurGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LigneCommandeFournisseurGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLigneCommandeFournisseurGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LigneCommandeFournisseur model
   */
  readonly fields: LigneCommandeFournisseurFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LigneCommandeFournisseur.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LigneCommandeFournisseurClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    commande<T extends CommandeFournisseurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CommandeFournisseurDefaultArgs<ExtArgs>>): Prisma__CommandeFournisseurClient<$Result.GetResult<Prisma.$CommandeFournisseurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    article<T extends ArticleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ArticleDefaultArgs<ExtArgs>>): Prisma__ArticleClient<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LigneCommandeFournisseur model
   */
  interface LigneCommandeFournisseurFieldRefs {
    readonly id: FieldRef<"LigneCommandeFournisseur", 'String'>
    readonly commandeId: FieldRef<"LigneCommandeFournisseur", 'String'>
    readonly articleId: FieldRef<"LigneCommandeFournisseur", 'String'>
    readonly quantite: FieldRef<"LigneCommandeFournisseur", 'Int'>
    readonly prixUnitaire: FieldRef<"LigneCommandeFournisseur", 'Decimal'>
  }
    

  // Custom InputTypes
  /**
   * LigneCommandeFournisseur findUnique
   */
  export type LigneCommandeFournisseurFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeFournisseur
     */
    select?: LigneCommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeFournisseur
     */
    omit?: LigneCommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeFournisseurInclude<ExtArgs> | null
    /**
     * Filter, which LigneCommandeFournisseur to fetch.
     */
    where: LigneCommandeFournisseurWhereUniqueInput
  }

  /**
   * LigneCommandeFournisseur findUniqueOrThrow
   */
  export type LigneCommandeFournisseurFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeFournisseur
     */
    select?: LigneCommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeFournisseur
     */
    omit?: LigneCommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeFournisseurInclude<ExtArgs> | null
    /**
     * Filter, which LigneCommandeFournisseur to fetch.
     */
    where: LigneCommandeFournisseurWhereUniqueInput
  }

  /**
   * LigneCommandeFournisseur findFirst
   */
  export type LigneCommandeFournisseurFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeFournisseur
     */
    select?: LigneCommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeFournisseur
     */
    omit?: LigneCommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeFournisseurInclude<ExtArgs> | null
    /**
     * Filter, which LigneCommandeFournisseur to fetch.
     */
    where?: LigneCommandeFournisseurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LigneCommandeFournisseurs to fetch.
     */
    orderBy?: LigneCommandeFournisseurOrderByWithRelationInput | LigneCommandeFournisseurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LigneCommandeFournisseurs.
     */
    cursor?: LigneCommandeFournisseurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LigneCommandeFournisseurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LigneCommandeFournisseurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LigneCommandeFournisseurs.
     */
    distinct?: LigneCommandeFournisseurScalarFieldEnum | LigneCommandeFournisseurScalarFieldEnum[]
  }

  /**
   * LigneCommandeFournisseur findFirstOrThrow
   */
  export type LigneCommandeFournisseurFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeFournisseur
     */
    select?: LigneCommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeFournisseur
     */
    omit?: LigneCommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeFournisseurInclude<ExtArgs> | null
    /**
     * Filter, which LigneCommandeFournisseur to fetch.
     */
    where?: LigneCommandeFournisseurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LigneCommandeFournisseurs to fetch.
     */
    orderBy?: LigneCommandeFournisseurOrderByWithRelationInput | LigneCommandeFournisseurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LigneCommandeFournisseurs.
     */
    cursor?: LigneCommandeFournisseurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LigneCommandeFournisseurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LigneCommandeFournisseurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LigneCommandeFournisseurs.
     */
    distinct?: LigneCommandeFournisseurScalarFieldEnum | LigneCommandeFournisseurScalarFieldEnum[]
  }

  /**
   * LigneCommandeFournisseur findMany
   */
  export type LigneCommandeFournisseurFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeFournisseur
     */
    select?: LigneCommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeFournisseur
     */
    omit?: LigneCommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeFournisseurInclude<ExtArgs> | null
    /**
     * Filter, which LigneCommandeFournisseurs to fetch.
     */
    where?: LigneCommandeFournisseurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LigneCommandeFournisseurs to fetch.
     */
    orderBy?: LigneCommandeFournisseurOrderByWithRelationInput | LigneCommandeFournisseurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LigneCommandeFournisseurs.
     */
    cursor?: LigneCommandeFournisseurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LigneCommandeFournisseurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LigneCommandeFournisseurs.
     */
    skip?: number
    distinct?: LigneCommandeFournisseurScalarFieldEnum | LigneCommandeFournisseurScalarFieldEnum[]
  }

  /**
   * LigneCommandeFournisseur create
   */
  export type LigneCommandeFournisseurCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeFournisseur
     */
    select?: LigneCommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeFournisseur
     */
    omit?: LigneCommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeFournisseurInclude<ExtArgs> | null
    /**
     * The data needed to create a LigneCommandeFournisseur.
     */
    data: XOR<LigneCommandeFournisseurCreateInput, LigneCommandeFournisseurUncheckedCreateInput>
  }

  /**
   * LigneCommandeFournisseur createMany
   */
  export type LigneCommandeFournisseurCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LigneCommandeFournisseurs.
     */
    data: LigneCommandeFournisseurCreateManyInput | LigneCommandeFournisseurCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LigneCommandeFournisseur createManyAndReturn
   */
  export type LigneCommandeFournisseurCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeFournisseur
     */
    select?: LigneCommandeFournisseurSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeFournisseur
     */
    omit?: LigneCommandeFournisseurOmit<ExtArgs> | null
    /**
     * The data used to create many LigneCommandeFournisseurs.
     */
    data: LigneCommandeFournisseurCreateManyInput | LigneCommandeFournisseurCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeFournisseurIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LigneCommandeFournisseur update
   */
  export type LigneCommandeFournisseurUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeFournisseur
     */
    select?: LigneCommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeFournisseur
     */
    omit?: LigneCommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeFournisseurInclude<ExtArgs> | null
    /**
     * The data needed to update a LigneCommandeFournisseur.
     */
    data: XOR<LigneCommandeFournisseurUpdateInput, LigneCommandeFournisseurUncheckedUpdateInput>
    /**
     * Choose, which LigneCommandeFournisseur to update.
     */
    where: LigneCommandeFournisseurWhereUniqueInput
  }

  /**
   * LigneCommandeFournisseur updateMany
   */
  export type LigneCommandeFournisseurUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LigneCommandeFournisseurs.
     */
    data: XOR<LigneCommandeFournisseurUpdateManyMutationInput, LigneCommandeFournisseurUncheckedUpdateManyInput>
    /**
     * Filter which LigneCommandeFournisseurs to update
     */
    where?: LigneCommandeFournisseurWhereInput
    /**
     * Limit how many LigneCommandeFournisseurs to update.
     */
    limit?: number
  }

  /**
   * LigneCommandeFournisseur updateManyAndReturn
   */
  export type LigneCommandeFournisseurUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeFournisseur
     */
    select?: LigneCommandeFournisseurSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeFournisseur
     */
    omit?: LigneCommandeFournisseurOmit<ExtArgs> | null
    /**
     * The data used to update LigneCommandeFournisseurs.
     */
    data: XOR<LigneCommandeFournisseurUpdateManyMutationInput, LigneCommandeFournisseurUncheckedUpdateManyInput>
    /**
     * Filter which LigneCommandeFournisseurs to update
     */
    where?: LigneCommandeFournisseurWhereInput
    /**
     * Limit how many LigneCommandeFournisseurs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeFournisseurIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * LigneCommandeFournisseur upsert
   */
  export type LigneCommandeFournisseurUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeFournisseur
     */
    select?: LigneCommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeFournisseur
     */
    omit?: LigneCommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeFournisseurInclude<ExtArgs> | null
    /**
     * The filter to search for the LigneCommandeFournisseur to update in case it exists.
     */
    where: LigneCommandeFournisseurWhereUniqueInput
    /**
     * In case the LigneCommandeFournisseur found by the `where` argument doesn't exist, create a new LigneCommandeFournisseur with this data.
     */
    create: XOR<LigneCommandeFournisseurCreateInput, LigneCommandeFournisseurUncheckedCreateInput>
    /**
     * In case the LigneCommandeFournisseur was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LigneCommandeFournisseurUpdateInput, LigneCommandeFournisseurUncheckedUpdateInput>
  }

  /**
   * LigneCommandeFournisseur delete
   */
  export type LigneCommandeFournisseurDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeFournisseur
     */
    select?: LigneCommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeFournisseur
     */
    omit?: LigneCommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeFournisseurInclude<ExtArgs> | null
    /**
     * Filter which LigneCommandeFournisseur to delete.
     */
    where: LigneCommandeFournisseurWhereUniqueInput
  }

  /**
   * LigneCommandeFournisseur deleteMany
   */
  export type LigneCommandeFournisseurDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LigneCommandeFournisseurs to delete
     */
    where?: LigneCommandeFournisseurWhereInput
    /**
     * Limit how many LigneCommandeFournisseurs to delete.
     */
    limit?: number
  }

  /**
   * LigneCommandeFournisseur without action
   */
  export type LigneCommandeFournisseurDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeFournisseur
     */
    select?: LigneCommandeFournisseurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeFournisseur
     */
    omit?: LigneCommandeFournisseurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeFournisseurInclude<ExtArgs> | null
  }


  /**
   * Model CommandeClient
   */

  export type AggregateCommandeClient = {
    _count: CommandeClientCountAggregateOutputType | null
    _avg: CommandeClientAvgAggregateOutputType | null
    _sum: CommandeClientSumAggregateOutputType | null
    _min: CommandeClientMinAggregateOutputType | null
    _max: CommandeClientMaxAggregateOutputType | null
  }

  export type CommandeClientAvgAggregateOutputType = {
    total: Decimal | null
  }

  export type CommandeClientSumAggregateOutputType = {
    total: Decimal | null
  }

  export type CommandeClientMinAggregateOutputType = {
    id: string | null
    clientId: string | null
    statut: $Enums.StatutCommandeClient | null
    total: Decimal | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CommandeClientMaxAggregateOutputType = {
    id: string | null
    clientId: string | null
    statut: $Enums.StatutCommandeClient | null
    total: Decimal | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CommandeClientCountAggregateOutputType = {
    id: number
    clientId: number
    statut: number
    total: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CommandeClientAvgAggregateInputType = {
    total?: true
  }

  export type CommandeClientSumAggregateInputType = {
    total?: true
  }

  export type CommandeClientMinAggregateInputType = {
    id?: true
    clientId?: true
    statut?: true
    total?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CommandeClientMaxAggregateInputType = {
    id?: true
    clientId?: true
    statut?: true
    total?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CommandeClientCountAggregateInputType = {
    id?: true
    clientId?: true
    statut?: true
    total?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CommandeClientAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CommandeClient to aggregate.
     */
    where?: CommandeClientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommandeClients to fetch.
     */
    orderBy?: CommandeClientOrderByWithRelationInput | CommandeClientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CommandeClientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommandeClients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommandeClients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CommandeClients
    **/
    _count?: true | CommandeClientCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CommandeClientAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CommandeClientSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CommandeClientMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CommandeClientMaxAggregateInputType
  }

  export type GetCommandeClientAggregateType<T extends CommandeClientAggregateArgs> = {
        [P in keyof T & keyof AggregateCommandeClient]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCommandeClient[P]>
      : GetScalarType<T[P], AggregateCommandeClient[P]>
  }




  export type CommandeClientGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommandeClientWhereInput
    orderBy?: CommandeClientOrderByWithAggregationInput | CommandeClientOrderByWithAggregationInput[]
    by: CommandeClientScalarFieldEnum[] | CommandeClientScalarFieldEnum
    having?: CommandeClientScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CommandeClientCountAggregateInputType | true
    _avg?: CommandeClientAvgAggregateInputType
    _sum?: CommandeClientSumAggregateInputType
    _min?: CommandeClientMinAggregateInputType
    _max?: CommandeClientMaxAggregateInputType
  }

  export type CommandeClientGroupByOutputType = {
    id: string
    clientId: string
    statut: $Enums.StatutCommandeClient
    total: Decimal
    createdAt: Date
    updatedAt: Date
    _count: CommandeClientCountAggregateOutputType | null
    _avg: CommandeClientAvgAggregateOutputType | null
    _sum: CommandeClientSumAggregateOutputType | null
    _min: CommandeClientMinAggregateOutputType | null
    _max: CommandeClientMaxAggregateOutputType | null
  }

  type GetCommandeClientGroupByPayload<T extends CommandeClientGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CommandeClientGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CommandeClientGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CommandeClientGroupByOutputType[P]>
            : GetScalarType<T[P], CommandeClientGroupByOutputType[P]>
        }
      >
    >


  export type CommandeClientSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    clientId?: boolean
    statut?: boolean
    total?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    client?: boolean | ClientDefaultArgs<ExtArgs>
    lignes?: boolean | CommandeClient$lignesArgs<ExtArgs>
    _count?: boolean | CommandeClientCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["commandeClient"]>

  export type CommandeClientSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    clientId?: boolean
    statut?: boolean
    total?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    client?: boolean | ClientDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["commandeClient"]>

  export type CommandeClientSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    clientId?: boolean
    statut?: boolean
    total?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    client?: boolean | ClientDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["commandeClient"]>

  export type CommandeClientSelectScalar = {
    id?: boolean
    clientId?: boolean
    statut?: boolean
    total?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CommandeClientOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "clientId" | "statut" | "total" | "createdAt" | "updatedAt", ExtArgs["result"]["commandeClient"]>
  export type CommandeClientInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    client?: boolean | ClientDefaultArgs<ExtArgs>
    lignes?: boolean | CommandeClient$lignesArgs<ExtArgs>
    _count?: boolean | CommandeClientCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CommandeClientIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    client?: boolean | ClientDefaultArgs<ExtArgs>
  }
  export type CommandeClientIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    client?: boolean | ClientDefaultArgs<ExtArgs>
  }

  export type $CommandeClientPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CommandeClient"
    objects: {
      client: Prisma.$ClientPayload<ExtArgs>
      lignes: Prisma.$LigneCommandeClientPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      clientId: string
      statut: $Enums.StatutCommandeClient
      total: Prisma.Decimal
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["commandeClient"]>
    composites: {}
  }

  type CommandeClientGetPayload<S extends boolean | null | undefined | CommandeClientDefaultArgs> = $Result.GetResult<Prisma.$CommandeClientPayload, S>

  type CommandeClientCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CommandeClientFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CommandeClientCountAggregateInputType | true
    }

  export interface CommandeClientDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CommandeClient'], meta: { name: 'CommandeClient' } }
    /**
     * Find zero or one CommandeClient that matches the filter.
     * @param {CommandeClientFindUniqueArgs} args - Arguments to find a CommandeClient
     * @example
     * // Get one CommandeClient
     * const commandeClient = await prisma.commandeClient.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CommandeClientFindUniqueArgs>(args: SelectSubset<T, CommandeClientFindUniqueArgs<ExtArgs>>): Prisma__CommandeClientClient<$Result.GetResult<Prisma.$CommandeClientPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CommandeClient that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CommandeClientFindUniqueOrThrowArgs} args - Arguments to find a CommandeClient
     * @example
     * // Get one CommandeClient
     * const commandeClient = await prisma.commandeClient.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CommandeClientFindUniqueOrThrowArgs>(args: SelectSubset<T, CommandeClientFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CommandeClientClient<$Result.GetResult<Prisma.$CommandeClientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CommandeClient that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommandeClientFindFirstArgs} args - Arguments to find a CommandeClient
     * @example
     * // Get one CommandeClient
     * const commandeClient = await prisma.commandeClient.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CommandeClientFindFirstArgs>(args?: SelectSubset<T, CommandeClientFindFirstArgs<ExtArgs>>): Prisma__CommandeClientClient<$Result.GetResult<Prisma.$CommandeClientPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CommandeClient that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommandeClientFindFirstOrThrowArgs} args - Arguments to find a CommandeClient
     * @example
     * // Get one CommandeClient
     * const commandeClient = await prisma.commandeClient.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CommandeClientFindFirstOrThrowArgs>(args?: SelectSubset<T, CommandeClientFindFirstOrThrowArgs<ExtArgs>>): Prisma__CommandeClientClient<$Result.GetResult<Prisma.$CommandeClientPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CommandeClients that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommandeClientFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CommandeClients
     * const commandeClients = await prisma.commandeClient.findMany()
     * 
     * // Get first 10 CommandeClients
     * const commandeClients = await prisma.commandeClient.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const commandeClientWithIdOnly = await prisma.commandeClient.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CommandeClientFindManyArgs>(args?: SelectSubset<T, CommandeClientFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommandeClientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CommandeClient.
     * @param {CommandeClientCreateArgs} args - Arguments to create a CommandeClient.
     * @example
     * // Create one CommandeClient
     * const CommandeClient = await prisma.commandeClient.create({
     *   data: {
     *     // ... data to create a CommandeClient
     *   }
     * })
     * 
     */
    create<T extends CommandeClientCreateArgs>(args: SelectSubset<T, CommandeClientCreateArgs<ExtArgs>>): Prisma__CommandeClientClient<$Result.GetResult<Prisma.$CommandeClientPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CommandeClients.
     * @param {CommandeClientCreateManyArgs} args - Arguments to create many CommandeClients.
     * @example
     * // Create many CommandeClients
     * const commandeClient = await prisma.commandeClient.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CommandeClientCreateManyArgs>(args?: SelectSubset<T, CommandeClientCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CommandeClients and returns the data saved in the database.
     * @param {CommandeClientCreateManyAndReturnArgs} args - Arguments to create many CommandeClients.
     * @example
     * // Create many CommandeClients
     * const commandeClient = await prisma.commandeClient.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CommandeClients and only return the `id`
     * const commandeClientWithIdOnly = await prisma.commandeClient.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CommandeClientCreateManyAndReturnArgs>(args?: SelectSubset<T, CommandeClientCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommandeClientPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CommandeClient.
     * @param {CommandeClientDeleteArgs} args - Arguments to delete one CommandeClient.
     * @example
     * // Delete one CommandeClient
     * const CommandeClient = await prisma.commandeClient.delete({
     *   where: {
     *     // ... filter to delete one CommandeClient
     *   }
     * })
     * 
     */
    delete<T extends CommandeClientDeleteArgs>(args: SelectSubset<T, CommandeClientDeleteArgs<ExtArgs>>): Prisma__CommandeClientClient<$Result.GetResult<Prisma.$CommandeClientPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CommandeClient.
     * @param {CommandeClientUpdateArgs} args - Arguments to update one CommandeClient.
     * @example
     * // Update one CommandeClient
     * const commandeClient = await prisma.commandeClient.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CommandeClientUpdateArgs>(args: SelectSubset<T, CommandeClientUpdateArgs<ExtArgs>>): Prisma__CommandeClientClient<$Result.GetResult<Prisma.$CommandeClientPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CommandeClients.
     * @param {CommandeClientDeleteManyArgs} args - Arguments to filter CommandeClients to delete.
     * @example
     * // Delete a few CommandeClients
     * const { count } = await prisma.commandeClient.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CommandeClientDeleteManyArgs>(args?: SelectSubset<T, CommandeClientDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CommandeClients.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommandeClientUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CommandeClients
     * const commandeClient = await prisma.commandeClient.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CommandeClientUpdateManyArgs>(args: SelectSubset<T, CommandeClientUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CommandeClients and returns the data updated in the database.
     * @param {CommandeClientUpdateManyAndReturnArgs} args - Arguments to update many CommandeClients.
     * @example
     * // Update many CommandeClients
     * const commandeClient = await prisma.commandeClient.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CommandeClients and only return the `id`
     * const commandeClientWithIdOnly = await prisma.commandeClient.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CommandeClientUpdateManyAndReturnArgs>(args: SelectSubset<T, CommandeClientUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommandeClientPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CommandeClient.
     * @param {CommandeClientUpsertArgs} args - Arguments to update or create a CommandeClient.
     * @example
     * // Update or create a CommandeClient
     * const commandeClient = await prisma.commandeClient.upsert({
     *   create: {
     *     // ... data to create a CommandeClient
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CommandeClient we want to update
     *   }
     * })
     */
    upsert<T extends CommandeClientUpsertArgs>(args: SelectSubset<T, CommandeClientUpsertArgs<ExtArgs>>): Prisma__CommandeClientClient<$Result.GetResult<Prisma.$CommandeClientPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CommandeClients.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommandeClientCountArgs} args - Arguments to filter CommandeClients to count.
     * @example
     * // Count the number of CommandeClients
     * const count = await prisma.commandeClient.count({
     *   where: {
     *     // ... the filter for the CommandeClients we want to count
     *   }
     * })
    **/
    count<T extends CommandeClientCountArgs>(
      args?: Subset<T, CommandeClientCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CommandeClientCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CommandeClient.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommandeClientAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CommandeClientAggregateArgs>(args: Subset<T, CommandeClientAggregateArgs>): Prisma.PrismaPromise<GetCommandeClientAggregateType<T>>

    /**
     * Group by CommandeClient.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommandeClientGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CommandeClientGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CommandeClientGroupByArgs['orderBy'] }
        : { orderBy?: CommandeClientGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CommandeClientGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCommandeClientGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CommandeClient model
   */
  readonly fields: CommandeClientFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CommandeClient.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CommandeClientClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    client<T extends ClientDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ClientDefaultArgs<ExtArgs>>): Prisma__ClientClient<$Result.GetResult<Prisma.$ClientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    lignes<T extends CommandeClient$lignesArgs<ExtArgs> = {}>(args?: Subset<T, CommandeClient$lignesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LigneCommandeClientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CommandeClient model
   */
  interface CommandeClientFieldRefs {
    readonly id: FieldRef<"CommandeClient", 'String'>
    readonly clientId: FieldRef<"CommandeClient", 'String'>
    readonly statut: FieldRef<"CommandeClient", 'StatutCommandeClient'>
    readonly total: FieldRef<"CommandeClient", 'Decimal'>
    readonly createdAt: FieldRef<"CommandeClient", 'DateTime'>
    readonly updatedAt: FieldRef<"CommandeClient", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CommandeClient findUnique
   */
  export type CommandeClientFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeClient
     */
    select?: CommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeClient
     */
    omit?: CommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeClientInclude<ExtArgs> | null
    /**
     * Filter, which CommandeClient to fetch.
     */
    where: CommandeClientWhereUniqueInput
  }

  /**
   * CommandeClient findUniqueOrThrow
   */
  export type CommandeClientFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeClient
     */
    select?: CommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeClient
     */
    omit?: CommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeClientInclude<ExtArgs> | null
    /**
     * Filter, which CommandeClient to fetch.
     */
    where: CommandeClientWhereUniqueInput
  }

  /**
   * CommandeClient findFirst
   */
  export type CommandeClientFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeClient
     */
    select?: CommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeClient
     */
    omit?: CommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeClientInclude<ExtArgs> | null
    /**
     * Filter, which CommandeClient to fetch.
     */
    where?: CommandeClientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommandeClients to fetch.
     */
    orderBy?: CommandeClientOrderByWithRelationInput | CommandeClientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CommandeClients.
     */
    cursor?: CommandeClientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommandeClients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommandeClients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CommandeClients.
     */
    distinct?: CommandeClientScalarFieldEnum | CommandeClientScalarFieldEnum[]
  }

  /**
   * CommandeClient findFirstOrThrow
   */
  export type CommandeClientFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeClient
     */
    select?: CommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeClient
     */
    omit?: CommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeClientInclude<ExtArgs> | null
    /**
     * Filter, which CommandeClient to fetch.
     */
    where?: CommandeClientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommandeClients to fetch.
     */
    orderBy?: CommandeClientOrderByWithRelationInput | CommandeClientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CommandeClients.
     */
    cursor?: CommandeClientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommandeClients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommandeClients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CommandeClients.
     */
    distinct?: CommandeClientScalarFieldEnum | CommandeClientScalarFieldEnum[]
  }

  /**
   * CommandeClient findMany
   */
  export type CommandeClientFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeClient
     */
    select?: CommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeClient
     */
    omit?: CommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeClientInclude<ExtArgs> | null
    /**
     * Filter, which CommandeClients to fetch.
     */
    where?: CommandeClientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommandeClients to fetch.
     */
    orderBy?: CommandeClientOrderByWithRelationInput | CommandeClientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CommandeClients.
     */
    cursor?: CommandeClientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommandeClients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommandeClients.
     */
    skip?: number
    distinct?: CommandeClientScalarFieldEnum | CommandeClientScalarFieldEnum[]
  }

  /**
   * CommandeClient create
   */
  export type CommandeClientCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeClient
     */
    select?: CommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeClient
     */
    omit?: CommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeClientInclude<ExtArgs> | null
    /**
     * The data needed to create a CommandeClient.
     */
    data: XOR<CommandeClientCreateInput, CommandeClientUncheckedCreateInput>
  }

  /**
   * CommandeClient createMany
   */
  export type CommandeClientCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CommandeClients.
     */
    data: CommandeClientCreateManyInput | CommandeClientCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CommandeClient createManyAndReturn
   */
  export type CommandeClientCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeClient
     */
    select?: CommandeClientSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeClient
     */
    omit?: CommandeClientOmit<ExtArgs> | null
    /**
     * The data used to create many CommandeClients.
     */
    data: CommandeClientCreateManyInput | CommandeClientCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeClientIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CommandeClient update
   */
  export type CommandeClientUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeClient
     */
    select?: CommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeClient
     */
    omit?: CommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeClientInclude<ExtArgs> | null
    /**
     * The data needed to update a CommandeClient.
     */
    data: XOR<CommandeClientUpdateInput, CommandeClientUncheckedUpdateInput>
    /**
     * Choose, which CommandeClient to update.
     */
    where: CommandeClientWhereUniqueInput
  }

  /**
   * CommandeClient updateMany
   */
  export type CommandeClientUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CommandeClients.
     */
    data: XOR<CommandeClientUpdateManyMutationInput, CommandeClientUncheckedUpdateManyInput>
    /**
     * Filter which CommandeClients to update
     */
    where?: CommandeClientWhereInput
    /**
     * Limit how many CommandeClients to update.
     */
    limit?: number
  }

  /**
   * CommandeClient updateManyAndReturn
   */
  export type CommandeClientUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeClient
     */
    select?: CommandeClientSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeClient
     */
    omit?: CommandeClientOmit<ExtArgs> | null
    /**
     * The data used to update CommandeClients.
     */
    data: XOR<CommandeClientUpdateManyMutationInput, CommandeClientUncheckedUpdateManyInput>
    /**
     * Filter which CommandeClients to update
     */
    where?: CommandeClientWhereInput
    /**
     * Limit how many CommandeClients to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeClientIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CommandeClient upsert
   */
  export type CommandeClientUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeClient
     */
    select?: CommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeClient
     */
    omit?: CommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeClientInclude<ExtArgs> | null
    /**
     * The filter to search for the CommandeClient to update in case it exists.
     */
    where: CommandeClientWhereUniqueInput
    /**
     * In case the CommandeClient found by the `where` argument doesn't exist, create a new CommandeClient with this data.
     */
    create: XOR<CommandeClientCreateInput, CommandeClientUncheckedCreateInput>
    /**
     * In case the CommandeClient was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CommandeClientUpdateInput, CommandeClientUncheckedUpdateInput>
  }

  /**
   * CommandeClient delete
   */
  export type CommandeClientDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeClient
     */
    select?: CommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeClient
     */
    omit?: CommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeClientInclude<ExtArgs> | null
    /**
     * Filter which CommandeClient to delete.
     */
    where: CommandeClientWhereUniqueInput
  }

  /**
   * CommandeClient deleteMany
   */
  export type CommandeClientDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CommandeClients to delete
     */
    where?: CommandeClientWhereInput
    /**
     * Limit how many CommandeClients to delete.
     */
    limit?: number
  }

  /**
   * CommandeClient.lignes
   */
  export type CommandeClient$lignesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeClient
     */
    select?: LigneCommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeClient
     */
    omit?: LigneCommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeClientInclude<ExtArgs> | null
    where?: LigneCommandeClientWhereInput
    orderBy?: LigneCommandeClientOrderByWithRelationInput | LigneCommandeClientOrderByWithRelationInput[]
    cursor?: LigneCommandeClientWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LigneCommandeClientScalarFieldEnum | LigneCommandeClientScalarFieldEnum[]
  }

  /**
   * CommandeClient without action
   */
  export type CommandeClientDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommandeClient
     */
    select?: CommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CommandeClient
     */
    omit?: CommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommandeClientInclude<ExtArgs> | null
  }


  /**
   * Model LigneCommandeClient
   */

  export type AggregateLigneCommandeClient = {
    _count: LigneCommandeClientCountAggregateOutputType | null
    _avg: LigneCommandeClientAvgAggregateOutputType | null
    _sum: LigneCommandeClientSumAggregateOutputType | null
    _min: LigneCommandeClientMinAggregateOutputType | null
    _max: LigneCommandeClientMaxAggregateOutputType | null
  }

  export type LigneCommandeClientAvgAggregateOutputType = {
    quantite: number | null
    prixUnitaire: Decimal | null
  }

  export type LigneCommandeClientSumAggregateOutputType = {
    quantite: number | null
    prixUnitaire: Decimal | null
  }

  export type LigneCommandeClientMinAggregateOutputType = {
    id: string | null
    commandeId: string | null
    articleId: string | null
    quantite: number | null
    prixUnitaire: Decimal | null
  }

  export type LigneCommandeClientMaxAggregateOutputType = {
    id: string | null
    commandeId: string | null
    articleId: string | null
    quantite: number | null
    prixUnitaire: Decimal | null
  }

  export type LigneCommandeClientCountAggregateOutputType = {
    id: number
    commandeId: number
    articleId: number
    quantite: number
    prixUnitaire: number
    _all: number
  }


  export type LigneCommandeClientAvgAggregateInputType = {
    quantite?: true
    prixUnitaire?: true
  }

  export type LigneCommandeClientSumAggregateInputType = {
    quantite?: true
    prixUnitaire?: true
  }

  export type LigneCommandeClientMinAggregateInputType = {
    id?: true
    commandeId?: true
    articleId?: true
    quantite?: true
    prixUnitaire?: true
  }

  export type LigneCommandeClientMaxAggregateInputType = {
    id?: true
    commandeId?: true
    articleId?: true
    quantite?: true
    prixUnitaire?: true
  }

  export type LigneCommandeClientCountAggregateInputType = {
    id?: true
    commandeId?: true
    articleId?: true
    quantite?: true
    prixUnitaire?: true
    _all?: true
  }

  export type LigneCommandeClientAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LigneCommandeClient to aggregate.
     */
    where?: LigneCommandeClientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LigneCommandeClients to fetch.
     */
    orderBy?: LigneCommandeClientOrderByWithRelationInput | LigneCommandeClientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LigneCommandeClientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LigneCommandeClients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LigneCommandeClients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LigneCommandeClients
    **/
    _count?: true | LigneCommandeClientCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LigneCommandeClientAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LigneCommandeClientSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LigneCommandeClientMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LigneCommandeClientMaxAggregateInputType
  }

  export type GetLigneCommandeClientAggregateType<T extends LigneCommandeClientAggregateArgs> = {
        [P in keyof T & keyof AggregateLigneCommandeClient]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLigneCommandeClient[P]>
      : GetScalarType<T[P], AggregateLigneCommandeClient[P]>
  }




  export type LigneCommandeClientGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LigneCommandeClientWhereInput
    orderBy?: LigneCommandeClientOrderByWithAggregationInput | LigneCommandeClientOrderByWithAggregationInput[]
    by: LigneCommandeClientScalarFieldEnum[] | LigneCommandeClientScalarFieldEnum
    having?: LigneCommandeClientScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LigneCommandeClientCountAggregateInputType | true
    _avg?: LigneCommandeClientAvgAggregateInputType
    _sum?: LigneCommandeClientSumAggregateInputType
    _min?: LigneCommandeClientMinAggregateInputType
    _max?: LigneCommandeClientMaxAggregateInputType
  }

  export type LigneCommandeClientGroupByOutputType = {
    id: string
    commandeId: string
    articleId: string
    quantite: number
    prixUnitaire: Decimal
    _count: LigneCommandeClientCountAggregateOutputType | null
    _avg: LigneCommandeClientAvgAggregateOutputType | null
    _sum: LigneCommandeClientSumAggregateOutputType | null
    _min: LigneCommandeClientMinAggregateOutputType | null
    _max: LigneCommandeClientMaxAggregateOutputType | null
  }

  type GetLigneCommandeClientGroupByPayload<T extends LigneCommandeClientGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LigneCommandeClientGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LigneCommandeClientGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LigneCommandeClientGroupByOutputType[P]>
            : GetScalarType<T[P], LigneCommandeClientGroupByOutputType[P]>
        }
      >
    >


  export type LigneCommandeClientSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    commandeId?: boolean
    articleId?: boolean
    quantite?: boolean
    prixUnitaire?: boolean
    commande?: boolean | CommandeClientDefaultArgs<ExtArgs>
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ligneCommandeClient"]>

  export type LigneCommandeClientSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    commandeId?: boolean
    articleId?: boolean
    quantite?: boolean
    prixUnitaire?: boolean
    commande?: boolean | CommandeClientDefaultArgs<ExtArgs>
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ligneCommandeClient"]>

  export type LigneCommandeClientSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    commandeId?: boolean
    articleId?: boolean
    quantite?: boolean
    prixUnitaire?: boolean
    commande?: boolean | CommandeClientDefaultArgs<ExtArgs>
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["ligneCommandeClient"]>

  export type LigneCommandeClientSelectScalar = {
    id?: boolean
    commandeId?: boolean
    articleId?: boolean
    quantite?: boolean
    prixUnitaire?: boolean
  }

  export type LigneCommandeClientOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "commandeId" | "articleId" | "quantite" | "prixUnitaire", ExtArgs["result"]["ligneCommandeClient"]>
  export type LigneCommandeClientInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    commande?: boolean | CommandeClientDefaultArgs<ExtArgs>
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }
  export type LigneCommandeClientIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    commande?: boolean | CommandeClientDefaultArgs<ExtArgs>
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }
  export type LigneCommandeClientIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    commande?: boolean | CommandeClientDefaultArgs<ExtArgs>
    article?: boolean | ArticleDefaultArgs<ExtArgs>
  }

  export type $LigneCommandeClientPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LigneCommandeClient"
    objects: {
      commande: Prisma.$CommandeClientPayload<ExtArgs>
      article: Prisma.$ArticlePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      commandeId: string
      articleId: string
      quantite: number
      prixUnitaire: Prisma.Decimal
    }, ExtArgs["result"]["ligneCommandeClient"]>
    composites: {}
  }

  type LigneCommandeClientGetPayload<S extends boolean | null | undefined | LigneCommandeClientDefaultArgs> = $Result.GetResult<Prisma.$LigneCommandeClientPayload, S>

  type LigneCommandeClientCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LigneCommandeClientFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LigneCommandeClientCountAggregateInputType | true
    }

  export interface LigneCommandeClientDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LigneCommandeClient'], meta: { name: 'LigneCommandeClient' } }
    /**
     * Find zero or one LigneCommandeClient that matches the filter.
     * @param {LigneCommandeClientFindUniqueArgs} args - Arguments to find a LigneCommandeClient
     * @example
     * // Get one LigneCommandeClient
     * const ligneCommandeClient = await prisma.ligneCommandeClient.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LigneCommandeClientFindUniqueArgs>(args: SelectSubset<T, LigneCommandeClientFindUniqueArgs<ExtArgs>>): Prisma__LigneCommandeClientClient<$Result.GetResult<Prisma.$LigneCommandeClientPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LigneCommandeClient that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LigneCommandeClientFindUniqueOrThrowArgs} args - Arguments to find a LigneCommandeClient
     * @example
     * // Get one LigneCommandeClient
     * const ligneCommandeClient = await prisma.ligneCommandeClient.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LigneCommandeClientFindUniqueOrThrowArgs>(args: SelectSubset<T, LigneCommandeClientFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LigneCommandeClientClient<$Result.GetResult<Prisma.$LigneCommandeClientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LigneCommandeClient that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LigneCommandeClientFindFirstArgs} args - Arguments to find a LigneCommandeClient
     * @example
     * // Get one LigneCommandeClient
     * const ligneCommandeClient = await prisma.ligneCommandeClient.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LigneCommandeClientFindFirstArgs>(args?: SelectSubset<T, LigneCommandeClientFindFirstArgs<ExtArgs>>): Prisma__LigneCommandeClientClient<$Result.GetResult<Prisma.$LigneCommandeClientPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LigneCommandeClient that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LigneCommandeClientFindFirstOrThrowArgs} args - Arguments to find a LigneCommandeClient
     * @example
     * // Get one LigneCommandeClient
     * const ligneCommandeClient = await prisma.ligneCommandeClient.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LigneCommandeClientFindFirstOrThrowArgs>(args?: SelectSubset<T, LigneCommandeClientFindFirstOrThrowArgs<ExtArgs>>): Prisma__LigneCommandeClientClient<$Result.GetResult<Prisma.$LigneCommandeClientPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LigneCommandeClients that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LigneCommandeClientFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LigneCommandeClients
     * const ligneCommandeClients = await prisma.ligneCommandeClient.findMany()
     * 
     * // Get first 10 LigneCommandeClients
     * const ligneCommandeClients = await prisma.ligneCommandeClient.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const ligneCommandeClientWithIdOnly = await prisma.ligneCommandeClient.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LigneCommandeClientFindManyArgs>(args?: SelectSubset<T, LigneCommandeClientFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LigneCommandeClientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LigneCommandeClient.
     * @param {LigneCommandeClientCreateArgs} args - Arguments to create a LigneCommandeClient.
     * @example
     * // Create one LigneCommandeClient
     * const LigneCommandeClient = await prisma.ligneCommandeClient.create({
     *   data: {
     *     // ... data to create a LigneCommandeClient
     *   }
     * })
     * 
     */
    create<T extends LigneCommandeClientCreateArgs>(args: SelectSubset<T, LigneCommandeClientCreateArgs<ExtArgs>>): Prisma__LigneCommandeClientClient<$Result.GetResult<Prisma.$LigneCommandeClientPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LigneCommandeClients.
     * @param {LigneCommandeClientCreateManyArgs} args - Arguments to create many LigneCommandeClients.
     * @example
     * // Create many LigneCommandeClients
     * const ligneCommandeClient = await prisma.ligneCommandeClient.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LigneCommandeClientCreateManyArgs>(args?: SelectSubset<T, LigneCommandeClientCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LigneCommandeClients and returns the data saved in the database.
     * @param {LigneCommandeClientCreateManyAndReturnArgs} args - Arguments to create many LigneCommandeClients.
     * @example
     * // Create many LigneCommandeClients
     * const ligneCommandeClient = await prisma.ligneCommandeClient.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LigneCommandeClients and only return the `id`
     * const ligneCommandeClientWithIdOnly = await prisma.ligneCommandeClient.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LigneCommandeClientCreateManyAndReturnArgs>(args?: SelectSubset<T, LigneCommandeClientCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LigneCommandeClientPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LigneCommandeClient.
     * @param {LigneCommandeClientDeleteArgs} args - Arguments to delete one LigneCommandeClient.
     * @example
     * // Delete one LigneCommandeClient
     * const LigneCommandeClient = await prisma.ligneCommandeClient.delete({
     *   where: {
     *     // ... filter to delete one LigneCommandeClient
     *   }
     * })
     * 
     */
    delete<T extends LigneCommandeClientDeleteArgs>(args: SelectSubset<T, LigneCommandeClientDeleteArgs<ExtArgs>>): Prisma__LigneCommandeClientClient<$Result.GetResult<Prisma.$LigneCommandeClientPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LigneCommandeClient.
     * @param {LigneCommandeClientUpdateArgs} args - Arguments to update one LigneCommandeClient.
     * @example
     * // Update one LigneCommandeClient
     * const ligneCommandeClient = await prisma.ligneCommandeClient.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LigneCommandeClientUpdateArgs>(args: SelectSubset<T, LigneCommandeClientUpdateArgs<ExtArgs>>): Prisma__LigneCommandeClientClient<$Result.GetResult<Prisma.$LigneCommandeClientPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LigneCommandeClients.
     * @param {LigneCommandeClientDeleteManyArgs} args - Arguments to filter LigneCommandeClients to delete.
     * @example
     * // Delete a few LigneCommandeClients
     * const { count } = await prisma.ligneCommandeClient.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LigneCommandeClientDeleteManyArgs>(args?: SelectSubset<T, LigneCommandeClientDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LigneCommandeClients.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LigneCommandeClientUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LigneCommandeClients
     * const ligneCommandeClient = await prisma.ligneCommandeClient.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LigneCommandeClientUpdateManyArgs>(args: SelectSubset<T, LigneCommandeClientUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LigneCommandeClients and returns the data updated in the database.
     * @param {LigneCommandeClientUpdateManyAndReturnArgs} args - Arguments to update many LigneCommandeClients.
     * @example
     * // Update many LigneCommandeClients
     * const ligneCommandeClient = await prisma.ligneCommandeClient.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LigneCommandeClients and only return the `id`
     * const ligneCommandeClientWithIdOnly = await prisma.ligneCommandeClient.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LigneCommandeClientUpdateManyAndReturnArgs>(args: SelectSubset<T, LigneCommandeClientUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LigneCommandeClientPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LigneCommandeClient.
     * @param {LigneCommandeClientUpsertArgs} args - Arguments to update or create a LigneCommandeClient.
     * @example
     * // Update or create a LigneCommandeClient
     * const ligneCommandeClient = await prisma.ligneCommandeClient.upsert({
     *   create: {
     *     // ... data to create a LigneCommandeClient
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LigneCommandeClient we want to update
     *   }
     * })
     */
    upsert<T extends LigneCommandeClientUpsertArgs>(args: SelectSubset<T, LigneCommandeClientUpsertArgs<ExtArgs>>): Prisma__LigneCommandeClientClient<$Result.GetResult<Prisma.$LigneCommandeClientPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LigneCommandeClients.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LigneCommandeClientCountArgs} args - Arguments to filter LigneCommandeClients to count.
     * @example
     * // Count the number of LigneCommandeClients
     * const count = await prisma.ligneCommandeClient.count({
     *   where: {
     *     // ... the filter for the LigneCommandeClients we want to count
     *   }
     * })
    **/
    count<T extends LigneCommandeClientCountArgs>(
      args?: Subset<T, LigneCommandeClientCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LigneCommandeClientCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LigneCommandeClient.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LigneCommandeClientAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LigneCommandeClientAggregateArgs>(args: Subset<T, LigneCommandeClientAggregateArgs>): Prisma.PrismaPromise<GetLigneCommandeClientAggregateType<T>>

    /**
     * Group by LigneCommandeClient.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LigneCommandeClientGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LigneCommandeClientGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LigneCommandeClientGroupByArgs['orderBy'] }
        : { orderBy?: LigneCommandeClientGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LigneCommandeClientGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLigneCommandeClientGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LigneCommandeClient model
   */
  readonly fields: LigneCommandeClientFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LigneCommandeClient.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LigneCommandeClientClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    commande<T extends CommandeClientDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CommandeClientDefaultArgs<ExtArgs>>): Prisma__CommandeClientClient<$Result.GetResult<Prisma.$CommandeClientPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    article<T extends ArticleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ArticleDefaultArgs<ExtArgs>>): Prisma__ArticleClient<$Result.GetResult<Prisma.$ArticlePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LigneCommandeClient model
   */
  interface LigneCommandeClientFieldRefs {
    readonly id: FieldRef<"LigneCommandeClient", 'String'>
    readonly commandeId: FieldRef<"LigneCommandeClient", 'String'>
    readonly articleId: FieldRef<"LigneCommandeClient", 'String'>
    readonly quantite: FieldRef<"LigneCommandeClient", 'Int'>
    readonly prixUnitaire: FieldRef<"LigneCommandeClient", 'Decimal'>
  }
    

  // Custom InputTypes
  /**
   * LigneCommandeClient findUnique
   */
  export type LigneCommandeClientFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeClient
     */
    select?: LigneCommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeClient
     */
    omit?: LigneCommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeClientInclude<ExtArgs> | null
    /**
     * Filter, which LigneCommandeClient to fetch.
     */
    where: LigneCommandeClientWhereUniqueInput
  }

  /**
   * LigneCommandeClient findUniqueOrThrow
   */
  export type LigneCommandeClientFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeClient
     */
    select?: LigneCommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeClient
     */
    omit?: LigneCommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeClientInclude<ExtArgs> | null
    /**
     * Filter, which LigneCommandeClient to fetch.
     */
    where: LigneCommandeClientWhereUniqueInput
  }

  /**
   * LigneCommandeClient findFirst
   */
  export type LigneCommandeClientFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeClient
     */
    select?: LigneCommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeClient
     */
    omit?: LigneCommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeClientInclude<ExtArgs> | null
    /**
     * Filter, which LigneCommandeClient to fetch.
     */
    where?: LigneCommandeClientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LigneCommandeClients to fetch.
     */
    orderBy?: LigneCommandeClientOrderByWithRelationInput | LigneCommandeClientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LigneCommandeClients.
     */
    cursor?: LigneCommandeClientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LigneCommandeClients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LigneCommandeClients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LigneCommandeClients.
     */
    distinct?: LigneCommandeClientScalarFieldEnum | LigneCommandeClientScalarFieldEnum[]
  }

  /**
   * LigneCommandeClient findFirstOrThrow
   */
  export type LigneCommandeClientFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeClient
     */
    select?: LigneCommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeClient
     */
    omit?: LigneCommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeClientInclude<ExtArgs> | null
    /**
     * Filter, which LigneCommandeClient to fetch.
     */
    where?: LigneCommandeClientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LigneCommandeClients to fetch.
     */
    orderBy?: LigneCommandeClientOrderByWithRelationInput | LigneCommandeClientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LigneCommandeClients.
     */
    cursor?: LigneCommandeClientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LigneCommandeClients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LigneCommandeClients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LigneCommandeClients.
     */
    distinct?: LigneCommandeClientScalarFieldEnum | LigneCommandeClientScalarFieldEnum[]
  }

  /**
   * LigneCommandeClient findMany
   */
  export type LigneCommandeClientFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeClient
     */
    select?: LigneCommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeClient
     */
    omit?: LigneCommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeClientInclude<ExtArgs> | null
    /**
     * Filter, which LigneCommandeClients to fetch.
     */
    where?: LigneCommandeClientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LigneCommandeClients to fetch.
     */
    orderBy?: LigneCommandeClientOrderByWithRelationInput | LigneCommandeClientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LigneCommandeClients.
     */
    cursor?: LigneCommandeClientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LigneCommandeClients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LigneCommandeClients.
     */
    skip?: number
    distinct?: LigneCommandeClientScalarFieldEnum | LigneCommandeClientScalarFieldEnum[]
  }

  /**
   * LigneCommandeClient create
   */
  export type LigneCommandeClientCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeClient
     */
    select?: LigneCommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeClient
     */
    omit?: LigneCommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeClientInclude<ExtArgs> | null
    /**
     * The data needed to create a LigneCommandeClient.
     */
    data: XOR<LigneCommandeClientCreateInput, LigneCommandeClientUncheckedCreateInput>
  }

  /**
   * LigneCommandeClient createMany
   */
  export type LigneCommandeClientCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LigneCommandeClients.
     */
    data: LigneCommandeClientCreateManyInput | LigneCommandeClientCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LigneCommandeClient createManyAndReturn
   */
  export type LigneCommandeClientCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeClient
     */
    select?: LigneCommandeClientSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeClient
     */
    omit?: LigneCommandeClientOmit<ExtArgs> | null
    /**
     * The data used to create many LigneCommandeClients.
     */
    data: LigneCommandeClientCreateManyInput | LigneCommandeClientCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeClientIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LigneCommandeClient update
   */
  export type LigneCommandeClientUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeClient
     */
    select?: LigneCommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeClient
     */
    omit?: LigneCommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeClientInclude<ExtArgs> | null
    /**
     * The data needed to update a LigneCommandeClient.
     */
    data: XOR<LigneCommandeClientUpdateInput, LigneCommandeClientUncheckedUpdateInput>
    /**
     * Choose, which LigneCommandeClient to update.
     */
    where: LigneCommandeClientWhereUniqueInput
  }

  /**
   * LigneCommandeClient updateMany
   */
  export type LigneCommandeClientUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LigneCommandeClients.
     */
    data: XOR<LigneCommandeClientUpdateManyMutationInput, LigneCommandeClientUncheckedUpdateManyInput>
    /**
     * Filter which LigneCommandeClients to update
     */
    where?: LigneCommandeClientWhereInput
    /**
     * Limit how many LigneCommandeClients to update.
     */
    limit?: number
  }

  /**
   * LigneCommandeClient updateManyAndReturn
   */
  export type LigneCommandeClientUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeClient
     */
    select?: LigneCommandeClientSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeClient
     */
    omit?: LigneCommandeClientOmit<ExtArgs> | null
    /**
     * The data used to update LigneCommandeClients.
     */
    data: XOR<LigneCommandeClientUpdateManyMutationInput, LigneCommandeClientUncheckedUpdateManyInput>
    /**
     * Filter which LigneCommandeClients to update
     */
    where?: LigneCommandeClientWhereInput
    /**
     * Limit how many LigneCommandeClients to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeClientIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * LigneCommandeClient upsert
   */
  export type LigneCommandeClientUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeClient
     */
    select?: LigneCommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeClient
     */
    omit?: LigneCommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeClientInclude<ExtArgs> | null
    /**
     * The filter to search for the LigneCommandeClient to update in case it exists.
     */
    where: LigneCommandeClientWhereUniqueInput
    /**
     * In case the LigneCommandeClient found by the `where` argument doesn't exist, create a new LigneCommandeClient with this data.
     */
    create: XOR<LigneCommandeClientCreateInput, LigneCommandeClientUncheckedCreateInput>
    /**
     * In case the LigneCommandeClient was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LigneCommandeClientUpdateInput, LigneCommandeClientUncheckedUpdateInput>
  }

  /**
   * LigneCommandeClient delete
   */
  export type LigneCommandeClientDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeClient
     */
    select?: LigneCommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeClient
     */
    omit?: LigneCommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeClientInclude<ExtArgs> | null
    /**
     * Filter which LigneCommandeClient to delete.
     */
    where: LigneCommandeClientWhereUniqueInput
  }

  /**
   * LigneCommandeClient deleteMany
   */
  export type LigneCommandeClientDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LigneCommandeClients to delete
     */
    where?: LigneCommandeClientWhereInput
    /**
     * Limit how many LigneCommandeClients to delete.
     */
    limit?: number
  }

  /**
   * LigneCommandeClient without action
   */
  export type LigneCommandeClientDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LigneCommandeClient
     */
    select?: LigneCommandeClientSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LigneCommandeClient
     */
    omit?: LigneCommandeClientOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LigneCommandeClientInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const FamilleScalarFieldEnum: {
    id: 'id',
    nom: 'nom',
    type: 'type',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type FamilleScalarFieldEnum = (typeof FamilleScalarFieldEnum)[keyof typeof FamilleScalarFieldEnum]


  export const MaisonScalarFieldEnum: {
    id: 'id',
    nom: 'nom',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MaisonScalarFieldEnum = (typeof MaisonScalarFieldEnum)[keyof typeof MaisonScalarFieldEnum]


  export const FournisseurScalarFieldEnum: {
    id: 'id',
    nom: 'nom',
    email: 'email',
    telephone: 'telephone',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type FournisseurScalarFieldEnum = (typeof FournisseurScalarFieldEnum)[keyof typeof FournisseurScalarFieldEnum]


  export const ClientScalarFieldEnum: {
    id: 'id',
    email: 'email',
    nom: 'nom',
    adresse: 'adresse',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ClientScalarFieldEnum = (typeof ClientScalarFieldEnum)[keyof typeof ClientScalarFieldEnum]


  export const ArticleScalarFieldEnum: {
    id: 'id',
    libelle: 'libelle',
    reference: 'reference',
    annee: 'annee',
    prixUnitaire: 'prixUnitaire',
    prixCarton: 'prixCarton',
    seuilMinimum: 'seuilMinimum',
    photoUrl: 'photoUrl',
    familleId: 'familleId',
    maisonId: 'maisonId',
    fournisseurId: 'fournisseurId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ArticleScalarFieldEnum = (typeof ArticleScalarFieldEnum)[keyof typeof ArticleScalarFieldEnum]


  export const MouvementStockScalarFieldEnum: {
    id: 'id',
    articleId: 'articleId',
    quantite: 'quantite',
    type: 'type',
    motif: 'motif',
    createdAt: 'createdAt'
  };

  export type MouvementStockScalarFieldEnum = (typeof MouvementStockScalarFieldEnum)[keyof typeof MouvementStockScalarFieldEnum]


  export const CommandeFournisseurScalarFieldEnum: {
    id: 'id',
    fournisseurId: 'fournisseurId',
    statut: 'statut',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CommandeFournisseurScalarFieldEnum = (typeof CommandeFournisseurScalarFieldEnum)[keyof typeof CommandeFournisseurScalarFieldEnum]


  export const LigneCommandeFournisseurScalarFieldEnum: {
    id: 'id',
    commandeId: 'commandeId',
    articleId: 'articleId',
    quantite: 'quantite',
    prixUnitaire: 'prixUnitaire'
  };

  export type LigneCommandeFournisseurScalarFieldEnum = (typeof LigneCommandeFournisseurScalarFieldEnum)[keyof typeof LigneCommandeFournisseurScalarFieldEnum]


  export const CommandeClientScalarFieldEnum: {
    id: 'id',
    clientId: 'clientId',
    statut: 'statut',
    total: 'total',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CommandeClientScalarFieldEnum = (typeof CommandeClientScalarFieldEnum)[keyof typeof CommandeClientScalarFieldEnum]


  export const LigneCommandeClientScalarFieldEnum: {
    id: 'id',
    commandeId: 'commandeId',
    articleId: 'articleId',
    quantite: 'quantite',
    prixUnitaire: 'prixUnitaire'
  };

  export type LigneCommandeClientScalarFieldEnum = (typeof LigneCommandeClientScalarFieldEnum)[keyof typeof LigneCommandeClientScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'FamilleType'
   */
  export type EnumFamilleTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FamilleType'>
    


  /**
   * Reference to a field of type 'FamilleType[]'
   */
  export type ListEnumFamilleTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'FamilleType[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'TypeMouvementStock'
   */
  export type EnumTypeMouvementStockFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TypeMouvementStock'>
    


  /**
   * Reference to a field of type 'TypeMouvementStock[]'
   */
  export type ListEnumTypeMouvementStockFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TypeMouvementStock[]'>
    


  /**
   * Reference to a field of type 'StatutCommandeFournisseur'
   */
  export type EnumStatutCommandeFournisseurFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutCommandeFournisseur'>
    


  /**
   * Reference to a field of type 'StatutCommandeFournisseur[]'
   */
  export type ListEnumStatutCommandeFournisseurFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutCommandeFournisseur[]'>
    


  /**
   * Reference to a field of type 'StatutCommandeClient'
   */
  export type EnumStatutCommandeClientFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutCommandeClient'>
    


  /**
   * Reference to a field of type 'StatutCommandeClient[]'
   */
  export type ListEnumStatutCommandeClientFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutCommandeClient[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type FamilleWhereInput = {
    AND?: FamilleWhereInput | FamilleWhereInput[]
    OR?: FamilleWhereInput[]
    NOT?: FamilleWhereInput | FamilleWhereInput[]
    id?: StringFilter<"Famille"> | string
    nom?: StringFilter<"Famille"> | string
    type?: EnumFamilleTypeNullableFilter<"Famille"> | $Enums.FamilleType | null
    createdAt?: DateTimeFilter<"Famille"> | Date | string
    updatedAt?: DateTimeFilter<"Famille"> | Date | string
    articles?: ArticleListRelationFilter
  }

  export type FamilleOrderByWithRelationInput = {
    id?: SortOrder
    nom?: SortOrder
    type?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    articles?: ArticleOrderByRelationAggregateInput
  }

  export type FamilleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: FamilleWhereInput | FamilleWhereInput[]
    OR?: FamilleWhereInput[]
    NOT?: FamilleWhereInput | FamilleWhereInput[]
    nom?: StringFilter<"Famille"> | string
    type?: EnumFamilleTypeNullableFilter<"Famille"> | $Enums.FamilleType | null
    createdAt?: DateTimeFilter<"Famille"> | Date | string
    updatedAt?: DateTimeFilter<"Famille"> | Date | string
    articles?: ArticleListRelationFilter
  }, "id">

  export type FamilleOrderByWithAggregationInput = {
    id?: SortOrder
    nom?: SortOrder
    type?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: FamilleCountOrderByAggregateInput
    _max?: FamilleMaxOrderByAggregateInput
    _min?: FamilleMinOrderByAggregateInput
  }

  export type FamilleScalarWhereWithAggregatesInput = {
    AND?: FamilleScalarWhereWithAggregatesInput | FamilleScalarWhereWithAggregatesInput[]
    OR?: FamilleScalarWhereWithAggregatesInput[]
    NOT?: FamilleScalarWhereWithAggregatesInput | FamilleScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Famille"> | string
    nom?: StringWithAggregatesFilter<"Famille"> | string
    type?: EnumFamilleTypeNullableWithAggregatesFilter<"Famille"> | $Enums.FamilleType | null
    createdAt?: DateTimeWithAggregatesFilter<"Famille"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Famille"> | Date | string
  }

  export type MaisonWhereInput = {
    AND?: MaisonWhereInput | MaisonWhereInput[]
    OR?: MaisonWhereInput[]
    NOT?: MaisonWhereInput | MaisonWhereInput[]
    id?: StringFilter<"Maison"> | string
    nom?: StringFilter<"Maison"> | string
    createdAt?: DateTimeFilter<"Maison"> | Date | string
    updatedAt?: DateTimeFilter<"Maison"> | Date | string
    articles?: ArticleListRelationFilter
  }

  export type MaisonOrderByWithRelationInput = {
    id?: SortOrder
    nom?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    articles?: ArticleOrderByRelationAggregateInput
  }

  export type MaisonWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MaisonWhereInput | MaisonWhereInput[]
    OR?: MaisonWhereInput[]
    NOT?: MaisonWhereInput | MaisonWhereInput[]
    nom?: StringFilter<"Maison"> | string
    createdAt?: DateTimeFilter<"Maison"> | Date | string
    updatedAt?: DateTimeFilter<"Maison"> | Date | string
    articles?: ArticleListRelationFilter
  }, "id">

  export type MaisonOrderByWithAggregationInput = {
    id?: SortOrder
    nom?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MaisonCountOrderByAggregateInput
    _max?: MaisonMaxOrderByAggregateInput
    _min?: MaisonMinOrderByAggregateInput
  }

  export type MaisonScalarWhereWithAggregatesInput = {
    AND?: MaisonScalarWhereWithAggregatesInput | MaisonScalarWhereWithAggregatesInput[]
    OR?: MaisonScalarWhereWithAggregatesInput[]
    NOT?: MaisonScalarWhereWithAggregatesInput | MaisonScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Maison"> | string
    nom?: StringWithAggregatesFilter<"Maison"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Maison"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Maison"> | Date | string
  }

  export type FournisseurWhereInput = {
    AND?: FournisseurWhereInput | FournisseurWhereInput[]
    OR?: FournisseurWhereInput[]
    NOT?: FournisseurWhereInput | FournisseurWhereInput[]
    id?: StringFilter<"Fournisseur"> | string
    nom?: StringFilter<"Fournisseur"> | string
    email?: StringNullableFilter<"Fournisseur"> | string | null
    telephone?: StringNullableFilter<"Fournisseur"> | string | null
    createdAt?: DateTimeFilter<"Fournisseur"> | Date | string
    updatedAt?: DateTimeFilter<"Fournisseur"> | Date | string
    commandes?: CommandeFournisseurListRelationFilter
    articles?: ArticleListRelationFilter
  }

  export type FournisseurOrderByWithRelationInput = {
    id?: SortOrder
    nom?: SortOrder
    email?: SortOrderInput | SortOrder
    telephone?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    commandes?: CommandeFournisseurOrderByRelationAggregateInput
    articles?: ArticleOrderByRelationAggregateInput
  }

  export type FournisseurWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: FournisseurWhereInput | FournisseurWhereInput[]
    OR?: FournisseurWhereInput[]
    NOT?: FournisseurWhereInput | FournisseurWhereInput[]
    nom?: StringFilter<"Fournisseur"> | string
    email?: StringNullableFilter<"Fournisseur"> | string | null
    telephone?: StringNullableFilter<"Fournisseur"> | string | null
    createdAt?: DateTimeFilter<"Fournisseur"> | Date | string
    updatedAt?: DateTimeFilter<"Fournisseur"> | Date | string
    commandes?: CommandeFournisseurListRelationFilter
    articles?: ArticleListRelationFilter
  }, "id">

  export type FournisseurOrderByWithAggregationInput = {
    id?: SortOrder
    nom?: SortOrder
    email?: SortOrderInput | SortOrder
    telephone?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: FournisseurCountOrderByAggregateInput
    _max?: FournisseurMaxOrderByAggregateInput
    _min?: FournisseurMinOrderByAggregateInput
  }

  export type FournisseurScalarWhereWithAggregatesInput = {
    AND?: FournisseurScalarWhereWithAggregatesInput | FournisseurScalarWhereWithAggregatesInput[]
    OR?: FournisseurScalarWhereWithAggregatesInput[]
    NOT?: FournisseurScalarWhereWithAggregatesInput | FournisseurScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Fournisseur"> | string
    nom?: StringWithAggregatesFilter<"Fournisseur"> | string
    email?: StringNullableWithAggregatesFilter<"Fournisseur"> | string | null
    telephone?: StringNullableWithAggregatesFilter<"Fournisseur"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Fournisseur"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Fournisseur"> | Date | string
  }

  export type ClientWhereInput = {
    AND?: ClientWhereInput | ClientWhereInput[]
    OR?: ClientWhereInput[]
    NOT?: ClientWhereInput | ClientWhereInput[]
    id?: StringFilter<"Client"> | string
    email?: StringFilter<"Client"> | string
    nom?: StringNullableFilter<"Client"> | string | null
    adresse?: StringNullableFilter<"Client"> | string | null
    createdAt?: DateTimeFilter<"Client"> | Date | string
    updatedAt?: DateTimeFilter<"Client"> | Date | string
    commandes?: CommandeClientListRelationFilter
  }

  export type ClientOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    nom?: SortOrderInput | SortOrder
    adresse?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    commandes?: CommandeClientOrderByRelationAggregateInput
  }

  export type ClientWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: ClientWhereInput | ClientWhereInput[]
    OR?: ClientWhereInput[]
    NOT?: ClientWhereInput | ClientWhereInput[]
    nom?: StringNullableFilter<"Client"> | string | null
    adresse?: StringNullableFilter<"Client"> | string | null
    createdAt?: DateTimeFilter<"Client"> | Date | string
    updatedAt?: DateTimeFilter<"Client"> | Date | string
    commandes?: CommandeClientListRelationFilter
  }, "id" | "email">

  export type ClientOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    nom?: SortOrderInput | SortOrder
    adresse?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ClientCountOrderByAggregateInput
    _max?: ClientMaxOrderByAggregateInput
    _min?: ClientMinOrderByAggregateInput
  }

  export type ClientScalarWhereWithAggregatesInput = {
    AND?: ClientScalarWhereWithAggregatesInput | ClientScalarWhereWithAggregatesInput[]
    OR?: ClientScalarWhereWithAggregatesInput[]
    NOT?: ClientScalarWhereWithAggregatesInput | ClientScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Client"> | string
    email?: StringWithAggregatesFilter<"Client"> | string
    nom?: StringNullableWithAggregatesFilter<"Client"> | string | null
    adresse?: StringNullableWithAggregatesFilter<"Client"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Client"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Client"> | Date | string
  }

  export type ArticleWhereInput = {
    AND?: ArticleWhereInput | ArticleWhereInput[]
    OR?: ArticleWhereInput[]
    NOT?: ArticleWhereInput | ArticleWhereInput[]
    id?: StringFilter<"Article"> | string
    libelle?: StringFilter<"Article"> | string
    reference?: StringFilter<"Article"> | string
    annee?: IntNullableFilter<"Article"> | number | null
    prixUnitaire?: DecimalFilter<"Article"> | Decimal | DecimalJsLike | number | string
    prixCarton?: DecimalNullableFilter<"Article"> | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFilter<"Article"> | number
    photoUrl?: StringNullableFilter<"Article"> | string | null
    familleId?: StringFilter<"Article"> | string
    maisonId?: StringFilter<"Article"> | string
    fournisseurId?: StringFilter<"Article"> | string
    createdAt?: DateTimeFilter<"Article"> | Date | string
    updatedAt?: DateTimeFilter<"Article"> | Date | string
    famille?: XOR<FamilleScalarRelationFilter, FamilleWhereInput>
    maison?: XOR<MaisonScalarRelationFilter, MaisonWhereInput>
    fournisseur?: XOR<FournisseurScalarRelationFilter, FournisseurWhereInput>
    mouvements?: MouvementStockListRelationFilter
    lignesCmdFourn?: LigneCommandeFournisseurListRelationFilter
    lignesCmdClient?: LigneCommandeClientListRelationFilter
  }

  export type ArticleOrderByWithRelationInput = {
    id?: SortOrder
    libelle?: SortOrder
    reference?: SortOrder
    annee?: SortOrderInput | SortOrder
    prixUnitaire?: SortOrder
    prixCarton?: SortOrderInput | SortOrder
    seuilMinimum?: SortOrder
    photoUrl?: SortOrderInput | SortOrder
    familleId?: SortOrder
    maisonId?: SortOrder
    fournisseurId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    famille?: FamilleOrderByWithRelationInput
    maison?: MaisonOrderByWithRelationInput
    fournisseur?: FournisseurOrderByWithRelationInput
    mouvements?: MouvementStockOrderByRelationAggregateInput
    lignesCmdFourn?: LigneCommandeFournisseurOrderByRelationAggregateInput
    lignesCmdClient?: LigneCommandeClientOrderByRelationAggregateInput
  }

  export type ArticleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    reference?: string
    AND?: ArticleWhereInput | ArticleWhereInput[]
    OR?: ArticleWhereInput[]
    NOT?: ArticleWhereInput | ArticleWhereInput[]
    libelle?: StringFilter<"Article"> | string
    annee?: IntNullableFilter<"Article"> | number | null
    prixUnitaire?: DecimalFilter<"Article"> | Decimal | DecimalJsLike | number | string
    prixCarton?: DecimalNullableFilter<"Article"> | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFilter<"Article"> | number
    photoUrl?: StringNullableFilter<"Article"> | string | null
    familleId?: StringFilter<"Article"> | string
    maisonId?: StringFilter<"Article"> | string
    fournisseurId?: StringFilter<"Article"> | string
    createdAt?: DateTimeFilter<"Article"> | Date | string
    updatedAt?: DateTimeFilter<"Article"> | Date | string
    famille?: XOR<FamilleScalarRelationFilter, FamilleWhereInput>
    maison?: XOR<MaisonScalarRelationFilter, MaisonWhereInput>
    fournisseur?: XOR<FournisseurScalarRelationFilter, FournisseurWhereInput>
    mouvements?: MouvementStockListRelationFilter
    lignesCmdFourn?: LigneCommandeFournisseurListRelationFilter
    lignesCmdClient?: LigneCommandeClientListRelationFilter
  }, "id" | "reference">

  export type ArticleOrderByWithAggregationInput = {
    id?: SortOrder
    libelle?: SortOrder
    reference?: SortOrder
    annee?: SortOrderInput | SortOrder
    prixUnitaire?: SortOrder
    prixCarton?: SortOrderInput | SortOrder
    seuilMinimum?: SortOrder
    photoUrl?: SortOrderInput | SortOrder
    familleId?: SortOrder
    maisonId?: SortOrder
    fournisseurId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ArticleCountOrderByAggregateInput
    _avg?: ArticleAvgOrderByAggregateInput
    _max?: ArticleMaxOrderByAggregateInput
    _min?: ArticleMinOrderByAggregateInput
    _sum?: ArticleSumOrderByAggregateInput
  }

  export type ArticleScalarWhereWithAggregatesInput = {
    AND?: ArticleScalarWhereWithAggregatesInput | ArticleScalarWhereWithAggregatesInput[]
    OR?: ArticleScalarWhereWithAggregatesInput[]
    NOT?: ArticleScalarWhereWithAggregatesInput | ArticleScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Article"> | string
    libelle?: StringWithAggregatesFilter<"Article"> | string
    reference?: StringWithAggregatesFilter<"Article"> | string
    annee?: IntNullableWithAggregatesFilter<"Article"> | number | null
    prixUnitaire?: DecimalWithAggregatesFilter<"Article"> | Decimal | DecimalJsLike | number | string
    prixCarton?: DecimalNullableWithAggregatesFilter<"Article"> | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntWithAggregatesFilter<"Article"> | number
    photoUrl?: StringNullableWithAggregatesFilter<"Article"> | string | null
    familleId?: StringWithAggregatesFilter<"Article"> | string
    maisonId?: StringWithAggregatesFilter<"Article"> | string
    fournisseurId?: StringWithAggregatesFilter<"Article"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Article"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Article"> | Date | string
  }

  export type MouvementStockWhereInput = {
    AND?: MouvementStockWhereInput | MouvementStockWhereInput[]
    OR?: MouvementStockWhereInput[]
    NOT?: MouvementStockWhereInput | MouvementStockWhereInput[]
    id?: StringFilter<"MouvementStock"> | string
    articleId?: StringFilter<"MouvementStock"> | string
    quantite?: IntFilter<"MouvementStock"> | number
    type?: EnumTypeMouvementStockFilter<"MouvementStock"> | $Enums.TypeMouvementStock
    motif?: StringNullableFilter<"MouvementStock"> | string | null
    createdAt?: DateTimeFilter<"MouvementStock"> | Date | string
    article?: XOR<ArticleScalarRelationFilter, ArticleWhereInput>
  }

  export type MouvementStockOrderByWithRelationInput = {
    id?: SortOrder
    articleId?: SortOrder
    quantite?: SortOrder
    type?: SortOrder
    motif?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    article?: ArticleOrderByWithRelationInput
  }

  export type MouvementStockWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MouvementStockWhereInput | MouvementStockWhereInput[]
    OR?: MouvementStockWhereInput[]
    NOT?: MouvementStockWhereInput | MouvementStockWhereInput[]
    articleId?: StringFilter<"MouvementStock"> | string
    quantite?: IntFilter<"MouvementStock"> | number
    type?: EnumTypeMouvementStockFilter<"MouvementStock"> | $Enums.TypeMouvementStock
    motif?: StringNullableFilter<"MouvementStock"> | string | null
    createdAt?: DateTimeFilter<"MouvementStock"> | Date | string
    article?: XOR<ArticleScalarRelationFilter, ArticleWhereInput>
  }, "id">

  export type MouvementStockOrderByWithAggregationInput = {
    id?: SortOrder
    articleId?: SortOrder
    quantite?: SortOrder
    type?: SortOrder
    motif?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: MouvementStockCountOrderByAggregateInput
    _avg?: MouvementStockAvgOrderByAggregateInput
    _max?: MouvementStockMaxOrderByAggregateInput
    _min?: MouvementStockMinOrderByAggregateInput
    _sum?: MouvementStockSumOrderByAggregateInput
  }

  export type MouvementStockScalarWhereWithAggregatesInput = {
    AND?: MouvementStockScalarWhereWithAggregatesInput | MouvementStockScalarWhereWithAggregatesInput[]
    OR?: MouvementStockScalarWhereWithAggregatesInput[]
    NOT?: MouvementStockScalarWhereWithAggregatesInput | MouvementStockScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MouvementStock"> | string
    articleId?: StringWithAggregatesFilter<"MouvementStock"> | string
    quantite?: IntWithAggregatesFilter<"MouvementStock"> | number
    type?: EnumTypeMouvementStockWithAggregatesFilter<"MouvementStock"> | $Enums.TypeMouvementStock
    motif?: StringNullableWithAggregatesFilter<"MouvementStock"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"MouvementStock"> | Date | string
  }

  export type CommandeFournisseurWhereInput = {
    AND?: CommandeFournisseurWhereInput | CommandeFournisseurWhereInput[]
    OR?: CommandeFournisseurWhereInput[]
    NOT?: CommandeFournisseurWhereInput | CommandeFournisseurWhereInput[]
    id?: StringFilter<"CommandeFournisseur"> | string
    fournisseurId?: StringFilter<"CommandeFournisseur"> | string
    statut?: EnumStatutCommandeFournisseurFilter<"CommandeFournisseur"> | $Enums.StatutCommandeFournisseur
    createdAt?: DateTimeFilter<"CommandeFournisseur"> | Date | string
    updatedAt?: DateTimeFilter<"CommandeFournisseur"> | Date | string
    fournisseur?: XOR<FournisseurScalarRelationFilter, FournisseurWhereInput>
    lignes?: LigneCommandeFournisseurListRelationFilter
  }

  export type CommandeFournisseurOrderByWithRelationInput = {
    id?: SortOrder
    fournisseurId?: SortOrder
    statut?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    fournisseur?: FournisseurOrderByWithRelationInput
    lignes?: LigneCommandeFournisseurOrderByRelationAggregateInput
  }

  export type CommandeFournisseurWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CommandeFournisseurWhereInput | CommandeFournisseurWhereInput[]
    OR?: CommandeFournisseurWhereInput[]
    NOT?: CommandeFournisseurWhereInput | CommandeFournisseurWhereInput[]
    fournisseurId?: StringFilter<"CommandeFournisseur"> | string
    statut?: EnumStatutCommandeFournisseurFilter<"CommandeFournisseur"> | $Enums.StatutCommandeFournisseur
    createdAt?: DateTimeFilter<"CommandeFournisseur"> | Date | string
    updatedAt?: DateTimeFilter<"CommandeFournisseur"> | Date | string
    fournisseur?: XOR<FournisseurScalarRelationFilter, FournisseurWhereInput>
    lignes?: LigneCommandeFournisseurListRelationFilter
  }, "id">

  export type CommandeFournisseurOrderByWithAggregationInput = {
    id?: SortOrder
    fournisseurId?: SortOrder
    statut?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CommandeFournisseurCountOrderByAggregateInput
    _max?: CommandeFournisseurMaxOrderByAggregateInput
    _min?: CommandeFournisseurMinOrderByAggregateInput
  }

  export type CommandeFournisseurScalarWhereWithAggregatesInput = {
    AND?: CommandeFournisseurScalarWhereWithAggregatesInput | CommandeFournisseurScalarWhereWithAggregatesInput[]
    OR?: CommandeFournisseurScalarWhereWithAggregatesInput[]
    NOT?: CommandeFournisseurScalarWhereWithAggregatesInput | CommandeFournisseurScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CommandeFournisseur"> | string
    fournisseurId?: StringWithAggregatesFilter<"CommandeFournisseur"> | string
    statut?: EnumStatutCommandeFournisseurWithAggregatesFilter<"CommandeFournisseur"> | $Enums.StatutCommandeFournisseur
    createdAt?: DateTimeWithAggregatesFilter<"CommandeFournisseur"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"CommandeFournisseur"> | Date | string
  }

  export type LigneCommandeFournisseurWhereInput = {
    AND?: LigneCommandeFournisseurWhereInput | LigneCommandeFournisseurWhereInput[]
    OR?: LigneCommandeFournisseurWhereInput[]
    NOT?: LigneCommandeFournisseurWhereInput | LigneCommandeFournisseurWhereInput[]
    id?: StringFilter<"LigneCommandeFournisseur"> | string
    commandeId?: StringFilter<"LigneCommandeFournisseur"> | string
    articleId?: StringFilter<"LigneCommandeFournisseur"> | string
    quantite?: IntFilter<"LigneCommandeFournisseur"> | number
    prixUnitaire?: DecimalNullableFilter<"LigneCommandeFournisseur"> | Decimal | DecimalJsLike | number | string | null
    commande?: XOR<CommandeFournisseurScalarRelationFilter, CommandeFournisseurWhereInput>
    article?: XOR<ArticleScalarRelationFilter, ArticleWhereInput>
  }

  export type LigneCommandeFournisseurOrderByWithRelationInput = {
    id?: SortOrder
    commandeId?: SortOrder
    articleId?: SortOrder
    quantite?: SortOrder
    prixUnitaire?: SortOrderInput | SortOrder
    commande?: CommandeFournisseurOrderByWithRelationInput
    article?: ArticleOrderByWithRelationInput
  }

  export type LigneCommandeFournisseurWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: LigneCommandeFournisseurWhereInput | LigneCommandeFournisseurWhereInput[]
    OR?: LigneCommandeFournisseurWhereInput[]
    NOT?: LigneCommandeFournisseurWhereInput | LigneCommandeFournisseurWhereInput[]
    commandeId?: StringFilter<"LigneCommandeFournisseur"> | string
    articleId?: StringFilter<"LigneCommandeFournisseur"> | string
    quantite?: IntFilter<"LigneCommandeFournisseur"> | number
    prixUnitaire?: DecimalNullableFilter<"LigneCommandeFournisseur"> | Decimal | DecimalJsLike | number | string | null
    commande?: XOR<CommandeFournisseurScalarRelationFilter, CommandeFournisseurWhereInput>
    article?: XOR<ArticleScalarRelationFilter, ArticleWhereInput>
  }, "id">

  export type LigneCommandeFournisseurOrderByWithAggregationInput = {
    id?: SortOrder
    commandeId?: SortOrder
    articleId?: SortOrder
    quantite?: SortOrder
    prixUnitaire?: SortOrderInput | SortOrder
    _count?: LigneCommandeFournisseurCountOrderByAggregateInput
    _avg?: LigneCommandeFournisseurAvgOrderByAggregateInput
    _max?: LigneCommandeFournisseurMaxOrderByAggregateInput
    _min?: LigneCommandeFournisseurMinOrderByAggregateInput
    _sum?: LigneCommandeFournisseurSumOrderByAggregateInput
  }

  export type LigneCommandeFournisseurScalarWhereWithAggregatesInput = {
    AND?: LigneCommandeFournisseurScalarWhereWithAggregatesInput | LigneCommandeFournisseurScalarWhereWithAggregatesInput[]
    OR?: LigneCommandeFournisseurScalarWhereWithAggregatesInput[]
    NOT?: LigneCommandeFournisseurScalarWhereWithAggregatesInput | LigneCommandeFournisseurScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LigneCommandeFournisseur"> | string
    commandeId?: StringWithAggregatesFilter<"LigneCommandeFournisseur"> | string
    articleId?: StringWithAggregatesFilter<"LigneCommandeFournisseur"> | string
    quantite?: IntWithAggregatesFilter<"LigneCommandeFournisseur"> | number
    prixUnitaire?: DecimalNullableWithAggregatesFilter<"LigneCommandeFournisseur"> | Decimal | DecimalJsLike | number | string | null
  }

  export type CommandeClientWhereInput = {
    AND?: CommandeClientWhereInput | CommandeClientWhereInput[]
    OR?: CommandeClientWhereInput[]
    NOT?: CommandeClientWhereInput | CommandeClientWhereInput[]
    id?: StringFilter<"CommandeClient"> | string
    clientId?: StringFilter<"CommandeClient"> | string
    statut?: EnumStatutCommandeClientFilter<"CommandeClient"> | $Enums.StatutCommandeClient
    total?: DecimalFilter<"CommandeClient"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFilter<"CommandeClient"> | Date | string
    updatedAt?: DateTimeFilter<"CommandeClient"> | Date | string
    client?: XOR<ClientScalarRelationFilter, ClientWhereInput>
    lignes?: LigneCommandeClientListRelationFilter
  }

  export type CommandeClientOrderByWithRelationInput = {
    id?: SortOrder
    clientId?: SortOrder
    statut?: SortOrder
    total?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    client?: ClientOrderByWithRelationInput
    lignes?: LigneCommandeClientOrderByRelationAggregateInput
  }

  export type CommandeClientWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CommandeClientWhereInput | CommandeClientWhereInput[]
    OR?: CommandeClientWhereInput[]
    NOT?: CommandeClientWhereInput | CommandeClientWhereInput[]
    clientId?: StringFilter<"CommandeClient"> | string
    statut?: EnumStatutCommandeClientFilter<"CommandeClient"> | $Enums.StatutCommandeClient
    total?: DecimalFilter<"CommandeClient"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFilter<"CommandeClient"> | Date | string
    updatedAt?: DateTimeFilter<"CommandeClient"> | Date | string
    client?: XOR<ClientScalarRelationFilter, ClientWhereInput>
    lignes?: LigneCommandeClientListRelationFilter
  }, "id">

  export type CommandeClientOrderByWithAggregationInput = {
    id?: SortOrder
    clientId?: SortOrder
    statut?: SortOrder
    total?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CommandeClientCountOrderByAggregateInput
    _avg?: CommandeClientAvgOrderByAggregateInput
    _max?: CommandeClientMaxOrderByAggregateInput
    _min?: CommandeClientMinOrderByAggregateInput
    _sum?: CommandeClientSumOrderByAggregateInput
  }

  export type CommandeClientScalarWhereWithAggregatesInput = {
    AND?: CommandeClientScalarWhereWithAggregatesInput | CommandeClientScalarWhereWithAggregatesInput[]
    OR?: CommandeClientScalarWhereWithAggregatesInput[]
    NOT?: CommandeClientScalarWhereWithAggregatesInput | CommandeClientScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CommandeClient"> | string
    clientId?: StringWithAggregatesFilter<"CommandeClient"> | string
    statut?: EnumStatutCommandeClientWithAggregatesFilter<"CommandeClient"> | $Enums.StatutCommandeClient
    total?: DecimalWithAggregatesFilter<"CommandeClient"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeWithAggregatesFilter<"CommandeClient"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"CommandeClient"> | Date | string
  }

  export type LigneCommandeClientWhereInput = {
    AND?: LigneCommandeClientWhereInput | LigneCommandeClientWhereInput[]
    OR?: LigneCommandeClientWhereInput[]
    NOT?: LigneCommandeClientWhereInput | LigneCommandeClientWhereInput[]
    id?: StringFilter<"LigneCommandeClient"> | string
    commandeId?: StringFilter<"LigneCommandeClient"> | string
    articleId?: StringFilter<"LigneCommandeClient"> | string
    quantite?: IntFilter<"LigneCommandeClient"> | number
    prixUnitaire?: DecimalFilter<"LigneCommandeClient"> | Decimal | DecimalJsLike | number | string
    commande?: XOR<CommandeClientScalarRelationFilter, CommandeClientWhereInput>
    article?: XOR<ArticleScalarRelationFilter, ArticleWhereInput>
  }

  export type LigneCommandeClientOrderByWithRelationInput = {
    id?: SortOrder
    commandeId?: SortOrder
    articleId?: SortOrder
    quantite?: SortOrder
    prixUnitaire?: SortOrder
    commande?: CommandeClientOrderByWithRelationInput
    article?: ArticleOrderByWithRelationInput
  }

  export type LigneCommandeClientWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: LigneCommandeClientWhereInput | LigneCommandeClientWhereInput[]
    OR?: LigneCommandeClientWhereInput[]
    NOT?: LigneCommandeClientWhereInput | LigneCommandeClientWhereInput[]
    commandeId?: StringFilter<"LigneCommandeClient"> | string
    articleId?: StringFilter<"LigneCommandeClient"> | string
    quantite?: IntFilter<"LigneCommandeClient"> | number
    prixUnitaire?: DecimalFilter<"LigneCommandeClient"> | Decimal | DecimalJsLike | number | string
    commande?: XOR<CommandeClientScalarRelationFilter, CommandeClientWhereInput>
    article?: XOR<ArticleScalarRelationFilter, ArticleWhereInput>
  }, "id">

  export type LigneCommandeClientOrderByWithAggregationInput = {
    id?: SortOrder
    commandeId?: SortOrder
    articleId?: SortOrder
    quantite?: SortOrder
    prixUnitaire?: SortOrder
    _count?: LigneCommandeClientCountOrderByAggregateInput
    _avg?: LigneCommandeClientAvgOrderByAggregateInput
    _max?: LigneCommandeClientMaxOrderByAggregateInput
    _min?: LigneCommandeClientMinOrderByAggregateInput
    _sum?: LigneCommandeClientSumOrderByAggregateInput
  }

  export type LigneCommandeClientScalarWhereWithAggregatesInput = {
    AND?: LigneCommandeClientScalarWhereWithAggregatesInput | LigneCommandeClientScalarWhereWithAggregatesInput[]
    OR?: LigneCommandeClientScalarWhereWithAggregatesInput[]
    NOT?: LigneCommandeClientScalarWhereWithAggregatesInput | LigneCommandeClientScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LigneCommandeClient"> | string
    commandeId?: StringWithAggregatesFilter<"LigneCommandeClient"> | string
    articleId?: StringWithAggregatesFilter<"LigneCommandeClient"> | string
    quantite?: IntWithAggregatesFilter<"LigneCommandeClient"> | number
    prixUnitaire?: DecimalWithAggregatesFilter<"LigneCommandeClient"> | Decimal | DecimalJsLike | number | string
  }

  export type FamilleCreateInput = {
    id?: string
    nom: string
    type?: $Enums.FamilleType | null
    createdAt?: Date | string
    updatedAt?: Date | string
    articles?: ArticleCreateNestedManyWithoutFamilleInput
  }

  export type FamilleUncheckedCreateInput = {
    id?: string
    nom: string
    type?: $Enums.FamilleType | null
    createdAt?: Date | string
    updatedAt?: Date | string
    articles?: ArticleUncheckedCreateNestedManyWithoutFamilleInput
  }

  export type FamilleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    type?: NullableEnumFamilleTypeFieldUpdateOperationsInput | $Enums.FamilleType | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    articles?: ArticleUpdateManyWithoutFamilleNestedInput
  }

  export type FamilleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    type?: NullableEnumFamilleTypeFieldUpdateOperationsInput | $Enums.FamilleType | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    articles?: ArticleUncheckedUpdateManyWithoutFamilleNestedInput
  }

  export type FamilleCreateManyInput = {
    id?: string
    nom: string
    type?: $Enums.FamilleType | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FamilleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    type?: NullableEnumFamilleTypeFieldUpdateOperationsInput | $Enums.FamilleType | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FamilleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    type?: NullableEnumFamilleTypeFieldUpdateOperationsInput | $Enums.FamilleType | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaisonCreateInput = {
    id?: string
    nom: string
    createdAt?: Date | string
    updatedAt?: Date | string
    articles?: ArticleCreateNestedManyWithoutMaisonInput
  }

  export type MaisonUncheckedCreateInput = {
    id?: string
    nom: string
    createdAt?: Date | string
    updatedAt?: Date | string
    articles?: ArticleUncheckedCreateNestedManyWithoutMaisonInput
  }

  export type MaisonUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    articles?: ArticleUpdateManyWithoutMaisonNestedInput
  }

  export type MaisonUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    articles?: ArticleUncheckedUpdateManyWithoutMaisonNestedInput
  }

  export type MaisonCreateManyInput = {
    id?: string
    nom: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MaisonUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaisonUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FournisseurCreateInput = {
    id?: string
    nom: string
    email?: string | null
    telephone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    commandes?: CommandeFournisseurCreateNestedManyWithoutFournisseurInput
    articles?: ArticleCreateNestedManyWithoutFournisseurInput
  }

  export type FournisseurUncheckedCreateInput = {
    id?: string
    nom: string
    email?: string | null
    telephone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    commandes?: CommandeFournisseurUncheckedCreateNestedManyWithoutFournisseurInput
    articles?: ArticleUncheckedCreateNestedManyWithoutFournisseurInput
  }

  export type FournisseurUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telephone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    commandes?: CommandeFournisseurUpdateManyWithoutFournisseurNestedInput
    articles?: ArticleUpdateManyWithoutFournisseurNestedInput
  }

  export type FournisseurUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telephone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    commandes?: CommandeFournisseurUncheckedUpdateManyWithoutFournisseurNestedInput
    articles?: ArticleUncheckedUpdateManyWithoutFournisseurNestedInput
  }

  export type FournisseurCreateManyInput = {
    id?: string
    nom: string
    email?: string | null
    telephone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FournisseurUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telephone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FournisseurUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telephone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ClientCreateInput = {
    id?: string
    email: string
    nom?: string | null
    adresse?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    commandes?: CommandeClientCreateNestedManyWithoutClientInput
  }

  export type ClientUncheckedCreateInput = {
    id?: string
    email: string
    nom?: string | null
    adresse?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    commandes?: CommandeClientUncheckedCreateNestedManyWithoutClientInput
  }

  export type ClientUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    commandes?: CommandeClientUpdateManyWithoutClientNestedInput
  }

  export type ClientUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    commandes?: CommandeClientUncheckedUpdateManyWithoutClientNestedInput
  }

  export type ClientCreateManyInput = {
    id?: string
    email: string
    nom?: string | null
    adresse?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ClientUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ClientUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArticleCreateInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    famille: FamilleCreateNestedOneWithoutArticlesInput
    maison: MaisonCreateNestedOneWithoutArticlesInput
    fournisseur: FournisseurCreateNestedOneWithoutArticlesInput
    mouvements?: MouvementStockCreateNestedManyWithoutArticleInput
    lignesCmdFourn?: LigneCommandeFournisseurCreateNestedManyWithoutArticleInput
    lignesCmdClient?: LigneCommandeClientCreateNestedManyWithoutArticleInput
  }

  export type ArticleUncheckedCreateInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    familleId: string
    maisonId: string
    fournisseurId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mouvements?: MouvementStockUncheckedCreateNestedManyWithoutArticleInput
    lignesCmdFourn?: LigneCommandeFournisseurUncheckedCreateNestedManyWithoutArticleInput
    lignesCmdClient?: LigneCommandeClientUncheckedCreateNestedManyWithoutArticleInput
  }

  export type ArticleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    famille?: FamilleUpdateOneRequiredWithoutArticlesNestedInput
    maison?: MaisonUpdateOneRequiredWithoutArticlesNestedInput
    fournisseur?: FournisseurUpdateOneRequiredWithoutArticlesNestedInput
    mouvements?: MouvementStockUpdateManyWithoutArticleNestedInput
    lignesCmdFourn?: LigneCommandeFournisseurUpdateManyWithoutArticleNestedInput
    lignesCmdClient?: LigneCommandeClientUpdateManyWithoutArticleNestedInput
  }

  export type ArticleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    familleId?: StringFieldUpdateOperationsInput | string
    maisonId?: StringFieldUpdateOperationsInput | string
    fournisseurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mouvements?: MouvementStockUncheckedUpdateManyWithoutArticleNestedInput
    lignesCmdFourn?: LigneCommandeFournisseurUncheckedUpdateManyWithoutArticleNestedInput
    lignesCmdClient?: LigneCommandeClientUncheckedUpdateManyWithoutArticleNestedInput
  }

  export type ArticleCreateManyInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    familleId: string
    maisonId: string
    fournisseurId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ArticleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArticleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    familleId?: StringFieldUpdateOperationsInput | string
    maisonId?: StringFieldUpdateOperationsInput | string
    fournisseurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MouvementStockCreateInput = {
    id?: string
    quantite: number
    type: $Enums.TypeMouvementStock
    motif?: string | null
    createdAt?: Date | string
    article: ArticleCreateNestedOneWithoutMouvementsInput
  }

  export type MouvementStockUncheckedCreateInput = {
    id?: string
    articleId: string
    quantite: number
    type: $Enums.TypeMouvementStock
    motif?: string | null
    createdAt?: Date | string
  }

  export type MouvementStockUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    type?: EnumTypeMouvementStockFieldUpdateOperationsInput | $Enums.TypeMouvementStock
    motif?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    article?: ArticleUpdateOneRequiredWithoutMouvementsNestedInput
  }

  export type MouvementStockUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    articleId?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    type?: EnumTypeMouvementStockFieldUpdateOperationsInput | $Enums.TypeMouvementStock
    motif?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MouvementStockCreateManyInput = {
    id?: string
    articleId: string
    quantite: number
    type: $Enums.TypeMouvementStock
    motif?: string | null
    createdAt?: Date | string
  }

  export type MouvementStockUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    type?: EnumTypeMouvementStockFieldUpdateOperationsInput | $Enums.TypeMouvementStock
    motif?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MouvementStockUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    articleId?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    type?: EnumTypeMouvementStockFieldUpdateOperationsInput | $Enums.TypeMouvementStock
    motif?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommandeFournisseurCreateInput = {
    id?: string
    statut?: $Enums.StatutCommandeFournisseur
    createdAt?: Date | string
    updatedAt?: Date | string
    fournisseur: FournisseurCreateNestedOneWithoutCommandesInput
    lignes?: LigneCommandeFournisseurCreateNestedManyWithoutCommandeInput
  }

  export type CommandeFournisseurUncheckedCreateInput = {
    id?: string
    fournisseurId: string
    statut?: $Enums.StatutCommandeFournisseur
    createdAt?: Date | string
    updatedAt?: Date | string
    lignes?: LigneCommandeFournisseurUncheckedCreateNestedManyWithoutCommandeInput
  }

  export type CommandeFournisseurUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeFournisseurFieldUpdateOperationsInput | $Enums.StatutCommandeFournisseur
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fournisseur?: FournisseurUpdateOneRequiredWithoutCommandesNestedInput
    lignes?: LigneCommandeFournisseurUpdateManyWithoutCommandeNestedInput
  }

  export type CommandeFournisseurUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fournisseurId?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeFournisseurFieldUpdateOperationsInput | $Enums.StatutCommandeFournisseur
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lignes?: LigneCommandeFournisseurUncheckedUpdateManyWithoutCommandeNestedInput
  }

  export type CommandeFournisseurCreateManyInput = {
    id?: string
    fournisseurId: string
    statut?: $Enums.StatutCommandeFournisseur
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CommandeFournisseurUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeFournisseurFieldUpdateOperationsInput | $Enums.StatutCommandeFournisseur
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommandeFournisseurUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    fournisseurId?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeFournisseurFieldUpdateOperationsInput | $Enums.StatutCommandeFournisseur
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LigneCommandeFournisseurCreateInput = {
    id?: string
    quantite: number
    prixUnitaire?: Decimal | DecimalJsLike | number | string | null
    commande: CommandeFournisseurCreateNestedOneWithoutLignesInput
    article: ArticleCreateNestedOneWithoutLignesCmdFournInput
  }

  export type LigneCommandeFournisseurUncheckedCreateInput = {
    id?: string
    commandeId: string
    articleId: string
    quantite: number
    prixUnitaire?: Decimal | DecimalJsLike | number | string | null
  }

  export type LigneCommandeFournisseurUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    commande?: CommandeFournisseurUpdateOneRequiredWithoutLignesNestedInput
    article?: ArticleUpdateOneRequiredWithoutLignesCmdFournNestedInput
  }

  export type LigneCommandeFournisseurUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    commandeId?: StringFieldUpdateOperationsInput | string
    articleId?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type LigneCommandeFournisseurCreateManyInput = {
    id?: string
    commandeId: string
    articleId: string
    quantite: number
    prixUnitaire?: Decimal | DecimalJsLike | number | string | null
  }

  export type LigneCommandeFournisseurUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type LigneCommandeFournisseurUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    commandeId?: StringFieldUpdateOperationsInput | string
    articleId?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type CommandeClientCreateInput = {
    id?: string
    statut?: $Enums.StatutCommandeClient
    total?: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    client: ClientCreateNestedOneWithoutCommandesInput
    lignes?: LigneCommandeClientCreateNestedManyWithoutCommandeInput
  }

  export type CommandeClientUncheckedCreateInput = {
    id?: string
    clientId: string
    statut?: $Enums.StatutCommandeClient
    total?: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    lignes?: LigneCommandeClientUncheckedCreateNestedManyWithoutCommandeInput
  }

  export type CommandeClientUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeClientFieldUpdateOperationsInput | $Enums.StatutCommandeClient
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    client?: ClientUpdateOneRequiredWithoutCommandesNestedInput
    lignes?: LigneCommandeClientUpdateManyWithoutCommandeNestedInput
  }

  export type CommandeClientUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientId?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeClientFieldUpdateOperationsInput | $Enums.StatutCommandeClient
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lignes?: LigneCommandeClientUncheckedUpdateManyWithoutCommandeNestedInput
  }

  export type CommandeClientCreateManyInput = {
    id?: string
    clientId: string
    statut?: $Enums.StatutCommandeClient
    total?: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CommandeClientUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeClientFieldUpdateOperationsInput | $Enums.StatutCommandeClient
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommandeClientUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientId?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeClientFieldUpdateOperationsInput | $Enums.StatutCommandeClient
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LigneCommandeClientCreateInput = {
    id?: string
    quantite: number
    prixUnitaire: Decimal | DecimalJsLike | number | string
    commande: CommandeClientCreateNestedOneWithoutLignesInput
    article: ArticleCreateNestedOneWithoutLignesCmdClientInput
  }

  export type LigneCommandeClientUncheckedCreateInput = {
    id?: string
    commandeId: string
    articleId: string
    quantite: number
    prixUnitaire: Decimal | DecimalJsLike | number | string
  }

  export type LigneCommandeClientUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    commande?: CommandeClientUpdateOneRequiredWithoutLignesNestedInput
    article?: ArticleUpdateOneRequiredWithoutLignesCmdClientNestedInput
  }

  export type LigneCommandeClientUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    commandeId?: StringFieldUpdateOperationsInput | string
    articleId?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type LigneCommandeClientCreateManyInput = {
    id?: string
    commandeId: string
    articleId: string
    quantite: number
    prixUnitaire: Decimal | DecimalJsLike | number | string
  }

  export type LigneCommandeClientUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type LigneCommandeClientUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    commandeId?: StringFieldUpdateOperationsInput | string
    articleId?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type EnumFamilleTypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilleType | EnumFamilleTypeFieldRefInput<$PrismaModel> | null
    in?: $Enums.FamilleType[] | ListEnumFamilleTypeFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.FamilleType[] | ListEnumFamilleTypeFieldRefInput<$PrismaModel> | null
    not?: NestedEnumFamilleTypeNullableFilter<$PrismaModel> | $Enums.FamilleType | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ArticleListRelationFilter = {
    every?: ArticleWhereInput
    some?: ArticleWhereInput
    none?: ArticleWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ArticleOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FamilleCountOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FamilleMaxOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FamilleMinOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type EnumFamilleTypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilleType | EnumFamilleTypeFieldRefInput<$PrismaModel> | null
    in?: $Enums.FamilleType[] | ListEnumFamilleTypeFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.FamilleType[] | ListEnumFamilleTypeFieldRefInput<$PrismaModel> | null
    not?: NestedEnumFamilleTypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.FamilleType | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumFamilleTypeNullableFilter<$PrismaModel>
    _max?: NestedEnumFamilleTypeNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type MaisonCountOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MaisonMaxOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MaisonMinOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type CommandeFournisseurListRelationFilter = {
    every?: CommandeFournisseurWhereInput
    some?: CommandeFournisseurWhereInput
    none?: CommandeFournisseurWhereInput
  }

  export type CommandeFournisseurOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FournisseurCountOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    email?: SortOrder
    telephone?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FournisseurMaxOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    email?: SortOrder
    telephone?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FournisseurMinOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    email?: SortOrder
    telephone?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type CommandeClientListRelationFilter = {
    every?: CommandeClientWhereInput
    some?: CommandeClientWhereInput
    none?: CommandeClientWhereInput
  }

  export type CommandeClientOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ClientCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    nom?: SortOrder
    adresse?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ClientMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    nom?: SortOrder
    adresse?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ClientMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    nom?: SortOrder
    adresse?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type FamilleScalarRelationFilter = {
    is?: FamilleWhereInput
    isNot?: FamilleWhereInput
  }

  export type MaisonScalarRelationFilter = {
    is?: MaisonWhereInput
    isNot?: MaisonWhereInput
  }

  export type FournisseurScalarRelationFilter = {
    is?: FournisseurWhereInput
    isNot?: FournisseurWhereInput
  }

  export type MouvementStockListRelationFilter = {
    every?: MouvementStockWhereInput
    some?: MouvementStockWhereInput
    none?: MouvementStockWhereInput
  }

  export type LigneCommandeFournisseurListRelationFilter = {
    every?: LigneCommandeFournisseurWhereInput
    some?: LigneCommandeFournisseurWhereInput
    none?: LigneCommandeFournisseurWhereInput
  }

  export type LigneCommandeClientListRelationFilter = {
    every?: LigneCommandeClientWhereInput
    some?: LigneCommandeClientWhereInput
    none?: LigneCommandeClientWhereInput
  }

  export type MouvementStockOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LigneCommandeFournisseurOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LigneCommandeClientOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ArticleCountOrderByAggregateInput = {
    id?: SortOrder
    libelle?: SortOrder
    reference?: SortOrder
    annee?: SortOrder
    prixUnitaire?: SortOrder
    prixCarton?: SortOrder
    seuilMinimum?: SortOrder
    photoUrl?: SortOrder
    familleId?: SortOrder
    maisonId?: SortOrder
    fournisseurId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ArticleAvgOrderByAggregateInput = {
    annee?: SortOrder
    prixUnitaire?: SortOrder
    prixCarton?: SortOrder
    seuilMinimum?: SortOrder
  }

  export type ArticleMaxOrderByAggregateInput = {
    id?: SortOrder
    libelle?: SortOrder
    reference?: SortOrder
    annee?: SortOrder
    prixUnitaire?: SortOrder
    prixCarton?: SortOrder
    seuilMinimum?: SortOrder
    photoUrl?: SortOrder
    familleId?: SortOrder
    maisonId?: SortOrder
    fournisseurId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ArticleMinOrderByAggregateInput = {
    id?: SortOrder
    libelle?: SortOrder
    reference?: SortOrder
    annee?: SortOrder
    prixUnitaire?: SortOrder
    prixCarton?: SortOrder
    seuilMinimum?: SortOrder
    photoUrl?: SortOrder
    familleId?: SortOrder
    maisonId?: SortOrder
    fournisseurId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ArticleSumOrderByAggregateInput = {
    annee?: SortOrder
    prixUnitaire?: SortOrder
    prixCarton?: SortOrder
    seuilMinimum?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumTypeMouvementStockFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeMouvementStock | EnumTypeMouvementStockFieldRefInput<$PrismaModel>
    in?: $Enums.TypeMouvementStock[] | ListEnumTypeMouvementStockFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeMouvementStock[] | ListEnumTypeMouvementStockFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeMouvementStockFilter<$PrismaModel> | $Enums.TypeMouvementStock
  }

  export type ArticleScalarRelationFilter = {
    is?: ArticleWhereInput
    isNot?: ArticleWhereInput
  }

  export type MouvementStockCountOrderByAggregateInput = {
    id?: SortOrder
    articleId?: SortOrder
    quantite?: SortOrder
    type?: SortOrder
    motif?: SortOrder
    createdAt?: SortOrder
  }

  export type MouvementStockAvgOrderByAggregateInput = {
    quantite?: SortOrder
  }

  export type MouvementStockMaxOrderByAggregateInput = {
    id?: SortOrder
    articleId?: SortOrder
    quantite?: SortOrder
    type?: SortOrder
    motif?: SortOrder
    createdAt?: SortOrder
  }

  export type MouvementStockMinOrderByAggregateInput = {
    id?: SortOrder
    articleId?: SortOrder
    quantite?: SortOrder
    type?: SortOrder
    motif?: SortOrder
    createdAt?: SortOrder
  }

  export type MouvementStockSumOrderByAggregateInput = {
    quantite?: SortOrder
  }

  export type EnumTypeMouvementStockWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeMouvementStock | EnumTypeMouvementStockFieldRefInput<$PrismaModel>
    in?: $Enums.TypeMouvementStock[] | ListEnumTypeMouvementStockFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeMouvementStock[] | ListEnumTypeMouvementStockFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeMouvementStockWithAggregatesFilter<$PrismaModel> | $Enums.TypeMouvementStock
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTypeMouvementStockFilter<$PrismaModel>
    _max?: NestedEnumTypeMouvementStockFilter<$PrismaModel>
  }

  export type EnumStatutCommandeFournisseurFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutCommandeFournisseur | EnumStatutCommandeFournisseurFieldRefInput<$PrismaModel>
    in?: $Enums.StatutCommandeFournisseur[] | ListEnumStatutCommandeFournisseurFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutCommandeFournisseur[] | ListEnumStatutCommandeFournisseurFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutCommandeFournisseurFilter<$PrismaModel> | $Enums.StatutCommandeFournisseur
  }

  export type CommandeFournisseurCountOrderByAggregateInput = {
    id?: SortOrder
    fournisseurId?: SortOrder
    statut?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CommandeFournisseurMaxOrderByAggregateInput = {
    id?: SortOrder
    fournisseurId?: SortOrder
    statut?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CommandeFournisseurMinOrderByAggregateInput = {
    id?: SortOrder
    fournisseurId?: SortOrder
    statut?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumStatutCommandeFournisseurWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutCommandeFournisseur | EnumStatutCommandeFournisseurFieldRefInput<$PrismaModel>
    in?: $Enums.StatutCommandeFournisseur[] | ListEnumStatutCommandeFournisseurFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutCommandeFournisseur[] | ListEnumStatutCommandeFournisseurFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutCommandeFournisseurWithAggregatesFilter<$PrismaModel> | $Enums.StatutCommandeFournisseur
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatutCommandeFournisseurFilter<$PrismaModel>
    _max?: NestedEnumStatutCommandeFournisseurFilter<$PrismaModel>
  }

  export type CommandeFournisseurScalarRelationFilter = {
    is?: CommandeFournisseurWhereInput
    isNot?: CommandeFournisseurWhereInput
  }

  export type LigneCommandeFournisseurCountOrderByAggregateInput = {
    id?: SortOrder
    commandeId?: SortOrder
    articleId?: SortOrder
    quantite?: SortOrder
    prixUnitaire?: SortOrder
  }

  export type LigneCommandeFournisseurAvgOrderByAggregateInput = {
    quantite?: SortOrder
    prixUnitaire?: SortOrder
  }

  export type LigneCommandeFournisseurMaxOrderByAggregateInput = {
    id?: SortOrder
    commandeId?: SortOrder
    articleId?: SortOrder
    quantite?: SortOrder
    prixUnitaire?: SortOrder
  }

  export type LigneCommandeFournisseurMinOrderByAggregateInput = {
    id?: SortOrder
    commandeId?: SortOrder
    articleId?: SortOrder
    quantite?: SortOrder
    prixUnitaire?: SortOrder
  }

  export type LigneCommandeFournisseurSumOrderByAggregateInput = {
    quantite?: SortOrder
    prixUnitaire?: SortOrder
  }

  export type EnumStatutCommandeClientFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutCommandeClient | EnumStatutCommandeClientFieldRefInput<$PrismaModel>
    in?: $Enums.StatutCommandeClient[] | ListEnumStatutCommandeClientFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutCommandeClient[] | ListEnumStatutCommandeClientFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutCommandeClientFilter<$PrismaModel> | $Enums.StatutCommandeClient
  }

  export type ClientScalarRelationFilter = {
    is?: ClientWhereInput
    isNot?: ClientWhereInput
  }

  export type CommandeClientCountOrderByAggregateInput = {
    id?: SortOrder
    clientId?: SortOrder
    statut?: SortOrder
    total?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CommandeClientAvgOrderByAggregateInput = {
    total?: SortOrder
  }

  export type CommandeClientMaxOrderByAggregateInput = {
    id?: SortOrder
    clientId?: SortOrder
    statut?: SortOrder
    total?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CommandeClientMinOrderByAggregateInput = {
    id?: SortOrder
    clientId?: SortOrder
    statut?: SortOrder
    total?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CommandeClientSumOrderByAggregateInput = {
    total?: SortOrder
  }

  export type EnumStatutCommandeClientWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutCommandeClient | EnumStatutCommandeClientFieldRefInput<$PrismaModel>
    in?: $Enums.StatutCommandeClient[] | ListEnumStatutCommandeClientFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutCommandeClient[] | ListEnumStatutCommandeClientFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutCommandeClientWithAggregatesFilter<$PrismaModel> | $Enums.StatutCommandeClient
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatutCommandeClientFilter<$PrismaModel>
    _max?: NestedEnumStatutCommandeClientFilter<$PrismaModel>
  }

  export type CommandeClientScalarRelationFilter = {
    is?: CommandeClientWhereInput
    isNot?: CommandeClientWhereInput
  }

  export type LigneCommandeClientCountOrderByAggregateInput = {
    id?: SortOrder
    commandeId?: SortOrder
    articleId?: SortOrder
    quantite?: SortOrder
    prixUnitaire?: SortOrder
  }

  export type LigneCommandeClientAvgOrderByAggregateInput = {
    quantite?: SortOrder
    prixUnitaire?: SortOrder
  }

  export type LigneCommandeClientMaxOrderByAggregateInput = {
    id?: SortOrder
    commandeId?: SortOrder
    articleId?: SortOrder
    quantite?: SortOrder
    prixUnitaire?: SortOrder
  }

  export type LigneCommandeClientMinOrderByAggregateInput = {
    id?: SortOrder
    commandeId?: SortOrder
    articleId?: SortOrder
    quantite?: SortOrder
    prixUnitaire?: SortOrder
  }

  export type LigneCommandeClientSumOrderByAggregateInput = {
    quantite?: SortOrder
    prixUnitaire?: SortOrder
  }

  export type ArticleCreateNestedManyWithoutFamilleInput = {
    create?: XOR<ArticleCreateWithoutFamilleInput, ArticleUncheckedCreateWithoutFamilleInput> | ArticleCreateWithoutFamilleInput[] | ArticleUncheckedCreateWithoutFamilleInput[]
    connectOrCreate?: ArticleCreateOrConnectWithoutFamilleInput | ArticleCreateOrConnectWithoutFamilleInput[]
    createMany?: ArticleCreateManyFamilleInputEnvelope
    connect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
  }

  export type ArticleUncheckedCreateNestedManyWithoutFamilleInput = {
    create?: XOR<ArticleCreateWithoutFamilleInput, ArticleUncheckedCreateWithoutFamilleInput> | ArticleCreateWithoutFamilleInput[] | ArticleUncheckedCreateWithoutFamilleInput[]
    connectOrCreate?: ArticleCreateOrConnectWithoutFamilleInput | ArticleCreateOrConnectWithoutFamilleInput[]
    createMany?: ArticleCreateManyFamilleInputEnvelope
    connect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableEnumFamilleTypeFieldUpdateOperationsInput = {
    set?: $Enums.FamilleType | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ArticleUpdateManyWithoutFamilleNestedInput = {
    create?: XOR<ArticleCreateWithoutFamilleInput, ArticleUncheckedCreateWithoutFamilleInput> | ArticleCreateWithoutFamilleInput[] | ArticleUncheckedCreateWithoutFamilleInput[]
    connectOrCreate?: ArticleCreateOrConnectWithoutFamilleInput | ArticleCreateOrConnectWithoutFamilleInput[]
    upsert?: ArticleUpsertWithWhereUniqueWithoutFamilleInput | ArticleUpsertWithWhereUniqueWithoutFamilleInput[]
    createMany?: ArticleCreateManyFamilleInputEnvelope
    set?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    disconnect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    delete?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    connect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    update?: ArticleUpdateWithWhereUniqueWithoutFamilleInput | ArticleUpdateWithWhereUniqueWithoutFamilleInput[]
    updateMany?: ArticleUpdateManyWithWhereWithoutFamilleInput | ArticleUpdateManyWithWhereWithoutFamilleInput[]
    deleteMany?: ArticleScalarWhereInput | ArticleScalarWhereInput[]
  }

  export type ArticleUncheckedUpdateManyWithoutFamilleNestedInput = {
    create?: XOR<ArticleCreateWithoutFamilleInput, ArticleUncheckedCreateWithoutFamilleInput> | ArticleCreateWithoutFamilleInput[] | ArticleUncheckedCreateWithoutFamilleInput[]
    connectOrCreate?: ArticleCreateOrConnectWithoutFamilleInput | ArticleCreateOrConnectWithoutFamilleInput[]
    upsert?: ArticleUpsertWithWhereUniqueWithoutFamilleInput | ArticleUpsertWithWhereUniqueWithoutFamilleInput[]
    createMany?: ArticleCreateManyFamilleInputEnvelope
    set?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    disconnect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    delete?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    connect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    update?: ArticleUpdateWithWhereUniqueWithoutFamilleInput | ArticleUpdateWithWhereUniqueWithoutFamilleInput[]
    updateMany?: ArticleUpdateManyWithWhereWithoutFamilleInput | ArticleUpdateManyWithWhereWithoutFamilleInput[]
    deleteMany?: ArticleScalarWhereInput | ArticleScalarWhereInput[]
  }

  export type ArticleCreateNestedManyWithoutMaisonInput = {
    create?: XOR<ArticleCreateWithoutMaisonInput, ArticleUncheckedCreateWithoutMaisonInput> | ArticleCreateWithoutMaisonInput[] | ArticleUncheckedCreateWithoutMaisonInput[]
    connectOrCreate?: ArticleCreateOrConnectWithoutMaisonInput | ArticleCreateOrConnectWithoutMaisonInput[]
    createMany?: ArticleCreateManyMaisonInputEnvelope
    connect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
  }

  export type ArticleUncheckedCreateNestedManyWithoutMaisonInput = {
    create?: XOR<ArticleCreateWithoutMaisonInput, ArticleUncheckedCreateWithoutMaisonInput> | ArticleCreateWithoutMaisonInput[] | ArticleUncheckedCreateWithoutMaisonInput[]
    connectOrCreate?: ArticleCreateOrConnectWithoutMaisonInput | ArticleCreateOrConnectWithoutMaisonInput[]
    createMany?: ArticleCreateManyMaisonInputEnvelope
    connect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
  }

  export type ArticleUpdateManyWithoutMaisonNestedInput = {
    create?: XOR<ArticleCreateWithoutMaisonInput, ArticleUncheckedCreateWithoutMaisonInput> | ArticleCreateWithoutMaisonInput[] | ArticleUncheckedCreateWithoutMaisonInput[]
    connectOrCreate?: ArticleCreateOrConnectWithoutMaisonInput | ArticleCreateOrConnectWithoutMaisonInput[]
    upsert?: ArticleUpsertWithWhereUniqueWithoutMaisonInput | ArticleUpsertWithWhereUniqueWithoutMaisonInput[]
    createMany?: ArticleCreateManyMaisonInputEnvelope
    set?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    disconnect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    delete?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    connect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    update?: ArticleUpdateWithWhereUniqueWithoutMaisonInput | ArticleUpdateWithWhereUniqueWithoutMaisonInput[]
    updateMany?: ArticleUpdateManyWithWhereWithoutMaisonInput | ArticleUpdateManyWithWhereWithoutMaisonInput[]
    deleteMany?: ArticleScalarWhereInput | ArticleScalarWhereInput[]
  }

  export type ArticleUncheckedUpdateManyWithoutMaisonNestedInput = {
    create?: XOR<ArticleCreateWithoutMaisonInput, ArticleUncheckedCreateWithoutMaisonInput> | ArticleCreateWithoutMaisonInput[] | ArticleUncheckedCreateWithoutMaisonInput[]
    connectOrCreate?: ArticleCreateOrConnectWithoutMaisonInput | ArticleCreateOrConnectWithoutMaisonInput[]
    upsert?: ArticleUpsertWithWhereUniqueWithoutMaisonInput | ArticleUpsertWithWhereUniqueWithoutMaisonInput[]
    createMany?: ArticleCreateManyMaisonInputEnvelope
    set?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    disconnect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    delete?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    connect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    update?: ArticleUpdateWithWhereUniqueWithoutMaisonInput | ArticleUpdateWithWhereUniqueWithoutMaisonInput[]
    updateMany?: ArticleUpdateManyWithWhereWithoutMaisonInput | ArticleUpdateManyWithWhereWithoutMaisonInput[]
    deleteMany?: ArticleScalarWhereInput | ArticleScalarWhereInput[]
  }

  export type CommandeFournisseurCreateNestedManyWithoutFournisseurInput = {
    create?: XOR<CommandeFournisseurCreateWithoutFournisseurInput, CommandeFournisseurUncheckedCreateWithoutFournisseurInput> | CommandeFournisseurCreateWithoutFournisseurInput[] | CommandeFournisseurUncheckedCreateWithoutFournisseurInput[]
    connectOrCreate?: CommandeFournisseurCreateOrConnectWithoutFournisseurInput | CommandeFournisseurCreateOrConnectWithoutFournisseurInput[]
    createMany?: CommandeFournisseurCreateManyFournisseurInputEnvelope
    connect?: CommandeFournisseurWhereUniqueInput | CommandeFournisseurWhereUniqueInput[]
  }

  export type ArticleCreateNestedManyWithoutFournisseurInput = {
    create?: XOR<ArticleCreateWithoutFournisseurInput, ArticleUncheckedCreateWithoutFournisseurInput> | ArticleCreateWithoutFournisseurInput[] | ArticleUncheckedCreateWithoutFournisseurInput[]
    connectOrCreate?: ArticleCreateOrConnectWithoutFournisseurInput | ArticleCreateOrConnectWithoutFournisseurInput[]
    createMany?: ArticleCreateManyFournisseurInputEnvelope
    connect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
  }

  export type CommandeFournisseurUncheckedCreateNestedManyWithoutFournisseurInput = {
    create?: XOR<CommandeFournisseurCreateWithoutFournisseurInput, CommandeFournisseurUncheckedCreateWithoutFournisseurInput> | CommandeFournisseurCreateWithoutFournisseurInput[] | CommandeFournisseurUncheckedCreateWithoutFournisseurInput[]
    connectOrCreate?: CommandeFournisseurCreateOrConnectWithoutFournisseurInput | CommandeFournisseurCreateOrConnectWithoutFournisseurInput[]
    createMany?: CommandeFournisseurCreateManyFournisseurInputEnvelope
    connect?: CommandeFournisseurWhereUniqueInput | CommandeFournisseurWhereUniqueInput[]
  }

  export type ArticleUncheckedCreateNestedManyWithoutFournisseurInput = {
    create?: XOR<ArticleCreateWithoutFournisseurInput, ArticleUncheckedCreateWithoutFournisseurInput> | ArticleCreateWithoutFournisseurInput[] | ArticleUncheckedCreateWithoutFournisseurInput[]
    connectOrCreate?: ArticleCreateOrConnectWithoutFournisseurInput | ArticleCreateOrConnectWithoutFournisseurInput[]
    createMany?: ArticleCreateManyFournisseurInputEnvelope
    connect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type CommandeFournisseurUpdateManyWithoutFournisseurNestedInput = {
    create?: XOR<CommandeFournisseurCreateWithoutFournisseurInput, CommandeFournisseurUncheckedCreateWithoutFournisseurInput> | CommandeFournisseurCreateWithoutFournisseurInput[] | CommandeFournisseurUncheckedCreateWithoutFournisseurInput[]
    connectOrCreate?: CommandeFournisseurCreateOrConnectWithoutFournisseurInput | CommandeFournisseurCreateOrConnectWithoutFournisseurInput[]
    upsert?: CommandeFournisseurUpsertWithWhereUniqueWithoutFournisseurInput | CommandeFournisseurUpsertWithWhereUniqueWithoutFournisseurInput[]
    createMany?: CommandeFournisseurCreateManyFournisseurInputEnvelope
    set?: CommandeFournisseurWhereUniqueInput | CommandeFournisseurWhereUniqueInput[]
    disconnect?: CommandeFournisseurWhereUniqueInput | CommandeFournisseurWhereUniqueInput[]
    delete?: CommandeFournisseurWhereUniqueInput | CommandeFournisseurWhereUniqueInput[]
    connect?: CommandeFournisseurWhereUniqueInput | CommandeFournisseurWhereUniqueInput[]
    update?: CommandeFournisseurUpdateWithWhereUniqueWithoutFournisseurInput | CommandeFournisseurUpdateWithWhereUniqueWithoutFournisseurInput[]
    updateMany?: CommandeFournisseurUpdateManyWithWhereWithoutFournisseurInput | CommandeFournisseurUpdateManyWithWhereWithoutFournisseurInput[]
    deleteMany?: CommandeFournisseurScalarWhereInput | CommandeFournisseurScalarWhereInput[]
  }

  export type ArticleUpdateManyWithoutFournisseurNestedInput = {
    create?: XOR<ArticleCreateWithoutFournisseurInput, ArticleUncheckedCreateWithoutFournisseurInput> | ArticleCreateWithoutFournisseurInput[] | ArticleUncheckedCreateWithoutFournisseurInput[]
    connectOrCreate?: ArticleCreateOrConnectWithoutFournisseurInput | ArticleCreateOrConnectWithoutFournisseurInput[]
    upsert?: ArticleUpsertWithWhereUniqueWithoutFournisseurInput | ArticleUpsertWithWhereUniqueWithoutFournisseurInput[]
    createMany?: ArticleCreateManyFournisseurInputEnvelope
    set?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    disconnect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    delete?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    connect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    update?: ArticleUpdateWithWhereUniqueWithoutFournisseurInput | ArticleUpdateWithWhereUniqueWithoutFournisseurInput[]
    updateMany?: ArticleUpdateManyWithWhereWithoutFournisseurInput | ArticleUpdateManyWithWhereWithoutFournisseurInput[]
    deleteMany?: ArticleScalarWhereInput | ArticleScalarWhereInput[]
  }

  export type CommandeFournisseurUncheckedUpdateManyWithoutFournisseurNestedInput = {
    create?: XOR<CommandeFournisseurCreateWithoutFournisseurInput, CommandeFournisseurUncheckedCreateWithoutFournisseurInput> | CommandeFournisseurCreateWithoutFournisseurInput[] | CommandeFournisseurUncheckedCreateWithoutFournisseurInput[]
    connectOrCreate?: CommandeFournisseurCreateOrConnectWithoutFournisseurInput | CommandeFournisseurCreateOrConnectWithoutFournisseurInput[]
    upsert?: CommandeFournisseurUpsertWithWhereUniqueWithoutFournisseurInput | CommandeFournisseurUpsertWithWhereUniqueWithoutFournisseurInput[]
    createMany?: CommandeFournisseurCreateManyFournisseurInputEnvelope
    set?: CommandeFournisseurWhereUniqueInput | CommandeFournisseurWhereUniqueInput[]
    disconnect?: CommandeFournisseurWhereUniqueInput | CommandeFournisseurWhereUniqueInput[]
    delete?: CommandeFournisseurWhereUniqueInput | CommandeFournisseurWhereUniqueInput[]
    connect?: CommandeFournisseurWhereUniqueInput | CommandeFournisseurWhereUniqueInput[]
    update?: CommandeFournisseurUpdateWithWhereUniqueWithoutFournisseurInput | CommandeFournisseurUpdateWithWhereUniqueWithoutFournisseurInput[]
    updateMany?: CommandeFournisseurUpdateManyWithWhereWithoutFournisseurInput | CommandeFournisseurUpdateManyWithWhereWithoutFournisseurInput[]
    deleteMany?: CommandeFournisseurScalarWhereInput | CommandeFournisseurScalarWhereInput[]
  }

  export type ArticleUncheckedUpdateManyWithoutFournisseurNestedInput = {
    create?: XOR<ArticleCreateWithoutFournisseurInput, ArticleUncheckedCreateWithoutFournisseurInput> | ArticleCreateWithoutFournisseurInput[] | ArticleUncheckedCreateWithoutFournisseurInput[]
    connectOrCreate?: ArticleCreateOrConnectWithoutFournisseurInput | ArticleCreateOrConnectWithoutFournisseurInput[]
    upsert?: ArticleUpsertWithWhereUniqueWithoutFournisseurInput | ArticleUpsertWithWhereUniqueWithoutFournisseurInput[]
    createMany?: ArticleCreateManyFournisseurInputEnvelope
    set?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    disconnect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    delete?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    connect?: ArticleWhereUniqueInput | ArticleWhereUniqueInput[]
    update?: ArticleUpdateWithWhereUniqueWithoutFournisseurInput | ArticleUpdateWithWhereUniqueWithoutFournisseurInput[]
    updateMany?: ArticleUpdateManyWithWhereWithoutFournisseurInput | ArticleUpdateManyWithWhereWithoutFournisseurInput[]
    deleteMany?: ArticleScalarWhereInput | ArticleScalarWhereInput[]
  }

  export type CommandeClientCreateNestedManyWithoutClientInput = {
    create?: XOR<CommandeClientCreateWithoutClientInput, CommandeClientUncheckedCreateWithoutClientInput> | CommandeClientCreateWithoutClientInput[] | CommandeClientUncheckedCreateWithoutClientInput[]
    connectOrCreate?: CommandeClientCreateOrConnectWithoutClientInput | CommandeClientCreateOrConnectWithoutClientInput[]
    createMany?: CommandeClientCreateManyClientInputEnvelope
    connect?: CommandeClientWhereUniqueInput | CommandeClientWhereUniqueInput[]
  }

  export type CommandeClientUncheckedCreateNestedManyWithoutClientInput = {
    create?: XOR<CommandeClientCreateWithoutClientInput, CommandeClientUncheckedCreateWithoutClientInput> | CommandeClientCreateWithoutClientInput[] | CommandeClientUncheckedCreateWithoutClientInput[]
    connectOrCreate?: CommandeClientCreateOrConnectWithoutClientInput | CommandeClientCreateOrConnectWithoutClientInput[]
    createMany?: CommandeClientCreateManyClientInputEnvelope
    connect?: CommandeClientWhereUniqueInput | CommandeClientWhereUniqueInput[]
  }

  export type CommandeClientUpdateManyWithoutClientNestedInput = {
    create?: XOR<CommandeClientCreateWithoutClientInput, CommandeClientUncheckedCreateWithoutClientInput> | CommandeClientCreateWithoutClientInput[] | CommandeClientUncheckedCreateWithoutClientInput[]
    connectOrCreate?: CommandeClientCreateOrConnectWithoutClientInput | CommandeClientCreateOrConnectWithoutClientInput[]
    upsert?: CommandeClientUpsertWithWhereUniqueWithoutClientInput | CommandeClientUpsertWithWhereUniqueWithoutClientInput[]
    createMany?: CommandeClientCreateManyClientInputEnvelope
    set?: CommandeClientWhereUniqueInput | CommandeClientWhereUniqueInput[]
    disconnect?: CommandeClientWhereUniqueInput | CommandeClientWhereUniqueInput[]
    delete?: CommandeClientWhereUniqueInput | CommandeClientWhereUniqueInput[]
    connect?: CommandeClientWhereUniqueInput | CommandeClientWhereUniqueInput[]
    update?: CommandeClientUpdateWithWhereUniqueWithoutClientInput | CommandeClientUpdateWithWhereUniqueWithoutClientInput[]
    updateMany?: CommandeClientUpdateManyWithWhereWithoutClientInput | CommandeClientUpdateManyWithWhereWithoutClientInput[]
    deleteMany?: CommandeClientScalarWhereInput | CommandeClientScalarWhereInput[]
  }

  export type CommandeClientUncheckedUpdateManyWithoutClientNestedInput = {
    create?: XOR<CommandeClientCreateWithoutClientInput, CommandeClientUncheckedCreateWithoutClientInput> | CommandeClientCreateWithoutClientInput[] | CommandeClientUncheckedCreateWithoutClientInput[]
    connectOrCreate?: CommandeClientCreateOrConnectWithoutClientInput | CommandeClientCreateOrConnectWithoutClientInput[]
    upsert?: CommandeClientUpsertWithWhereUniqueWithoutClientInput | CommandeClientUpsertWithWhereUniqueWithoutClientInput[]
    createMany?: CommandeClientCreateManyClientInputEnvelope
    set?: CommandeClientWhereUniqueInput | CommandeClientWhereUniqueInput[]
    disconnect?: CommandeClientWhereUniqueInput | CommandeClientWhereUniqueInput[]
    delete?: CommandeClientWhereUniqueInput | CommandeClientWhereUniqueInput[]
    connect?: CommandeClientWhereUniqueInput | CommandeClientWhereUniqueInput[]
    update?: CommandeClientUpdateWithWhereUniqueWithoutClientInput | CommandeClientUpdateWithWhereUniqueWithoutClientInput[]
    updateMany?: CommandeClientUpdateManyWithWhereWithoutClientInput | CommandeClientUpdateManyWithWhereWithoutClientInput[]
    deleteMany?: CommandeClientScalarWhereInput | CommandeClientScalarWhereInput[]
  }

  export type FamilleCreateNestedOneWithoutArticlesInput = {
    create?: XOR<FamilleCreateWithoutArticlesInput, FamilleUncheckedCreateWithoutArticlesInput>
    connectOrCreate?: FamilleCreateOrConnectWithoutArticlesInput
    connect?: FamilleWhereUniqueInput
  }

  export type MaisonCreateNestedOneWithoutArticlesInput = {
    create?: XOR<MaisonCreateWithoutArticlesInput, MaisonUncheckedCreateWithoutArticlesInput>
    connectOrCreate?: MaisonCreateOrConnectWithoutArticlesInput
    connect?: MaisonWhereUniqueInput
  }

  export type FournisseurCreateNestedOneWithoutArticlesInput = {
    create?: XOR<FournisseurCreateWithoutArticlesInput, FournisseurUncheckedCreateWithoutArticlesInput>
    connectOrCreate?: FournisseurCreateOrConnectWithoutArticlesInput
    connect?: FournisseurWhereUniqueInput
  }

  export type MouvementStockCreateNestedManyWithoutArticleInput = {
    create?: XOR<MouvementStockCreateWithoutArticleInput, MouvementStockUncheckedCreateWithoutArticleInput> | MouvementStockCreateWithoutArticleInput[] | MouvementStockUncheckedCreateWithoutArticleInput[]
    connectOrCreate?: MouvementStockCreateOrConnectWithoutArticleInput | MouvementStockCreateOrConnectWithoutArticleInput[]
    createMany?: MouvementStockCreateManyArticleInputEnvelope
    connect?: MouvementStockWhereUniqueInput | MouvementStockWhereUniqueInput[]
  }

  export type LigneCommandeFournisseurCreateNestedManyWithoutArticleInput = {
    create?: XOR<LigneCommandeFournisseurCreateWithoutArticleInput, LigneCommandeFournisseurUncheckedCreateWithoutArticleInput> | LigneCommandeFournisseurCreateWithoutArticleInput[] | LigneCommandeFournisseurUncheckedCreateWithoutArticleInput[]
    connectOrCreate?: LigneCommandeFournisseurCreateOrConnectWithoutArticleInput | LigneCommandeFournisseurCreateOrConnectWithoutArticleInput[]
    createMany?: LigneCommandeFournisseurCreateManyArticleInputEnvelope
    connect?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
  }

  export type LigneCommandeClientCreateNestedManyWithoutArticleInput = {
    create?: XOR<LigneCommandeClientCreateWithoutArticleInput, LigneCommandeClientUncheckedCreateWithoutArticleInput> | LigneCommandeClientCreateWithoutArticleInput[] | LigneCommandeClientUncheckedCreateWithoutArticleInput[]
    connectOrCreate?: LigneCommandeClientCreateOrConnectWithoutArticleInput | LigneCommandeClientCreateOrConnectWithoutArticleInput[]
    createMany?: LigneCommandeClientCreateManyArticleInputEnvelope
    connect?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
  }

  export type MouvementStockUncheckedCreateNestedManyWithoutArticleInput = {
    create?: XOR<MouvementStockCreateWithoutArticleInput, MouvementStockUncheckedCreateWithoutArticleInput> | MouvementStockCreateWithoutArticleInput[] | MouvementStockUncheckedCreateWithoutArticleInput[]
    connectOrCreate?: MouvementStockCreateOrConnectWithoutArticleInput | MouvementStockCreateOrConnectWithoutArticleInput[]
    createMany?: MouvementStockCreateManyArticleInputEnvelope
    connect?: MouvementStockWhereUniqueInput | MouvementStockWhereUniqueInput[]
  }

  export type LigneCommandeFournisseurUncheckedCreateNestedManyWithoutArticleInput = {
    create?: XOR<LigneCommandeFournisseurCreateWithoutArticleInput, LigneCommandeFournisseurUncheckedCreateWithoutArticleInput> | LigneCommandeFournisseurCreateWithoutArticleInput[] | LigneCommandeFournisseurUncheckedCreateWithoutArticleInput[]
    connectOrCreate?: LigneCommandeFournisseurCreateOrConnectWithoutArticleInput | LigneCommandeFournisseurCreateOrConnectWithoutArticleInput[]
    createMany?: LigneCommandeFournisseurCreateManyArticleInputEnvelope
    connect?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
  }

  export type LigneCommandeClientUncheckedCreateNestedManyWithoutArticleInput = {
    create?: XOR<LigneCommandeClientCreateWithoutArticleInput, LigneCommandeClientUncheckedCreateWithoutArticleInput> | LigneCommandeClientCreateWithoutArticleInput[] | LigneCommandeClientUncheckedCreateWithoutArticleInput[]
    connectOrCreate?: LigneCommandeClientCreateOrConnectWithoutArticleInput | LigneCommandeClientCreateOrConnectWithoutArticleInput[]
    createMany?: LigneCommandeClientCreateManyArticleInputEnvelope
    connect?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type FamilleUpdateOneRequiredWithoutArticlesNestedInput = {
    create?: XOR<FamilleCreateWithoutArticlesInput, FamilleUncheckedCreateWithoutArticlesInput>
    connectOrCreate?: FamilleCreateOrConnectWithoutArticlesInput
    upsert?: FamilleUpsertWithoutArticlesInput
    connect?: FamilleWhereUniqueInput
    update?: XOR<XOR<FamilleUpdateToOneWithWhereWithoutArticlesInput, FamilleUpdateWithoutArticlesInput>, FamilleUncheckedUpdateWithoutArticlesInput>
  }

  export type MaisonUpdateOneRequiredWithoutArticlesNestedInput = {
    create?: XOR<MaisonCreateWithoutArticlesInput, MaisonUncheckedCreateWithoutArticlesInput>
    connectOrCreate?: MaisonCreateOrConnectWithoutArticlesInput
    upsert?: MaisonUpsertWithoutArticlesInput
    connect?: MaisonWhereUniqueInput
    update?: XOR<XOR<MaisonUpdateToOneWithWhereWithoutArticlesInput, MaisonUpdateWithoutArticlesInput>, MaisonUncheckedUpdateWithoutArticlesInput>
  }

  export type FournisseurUpdateOneRequiredWithoutArticlesNestedInput = {
    create?: XOR<FournisseurCreateWithoutArticlesInput, FournisseurUncheckedCreateWithoutArticlesInput>
    connectOrCreate?: FournisseurCreateOrConnectWithoutArticlesInput
    upsert?: FournisseurUpsertWithoutArticlesInput
    connect?: FournisseurWhereUniqueInput
    update?: XOR<XOR<FournisseurUpdateToOneWithWhereWithoutArticlesInput, FournisseurUpdateWithoutArticlesInput>, FournisseurUncheckedUpdateWithoutArticlesInput>
  }

  export type MouvementStockUpdateManyWithoutArticleNestedInput = {
    create?: XOR<MouvementStockCreateWithoutArticleInput, MouvementStockUncheckedCreateWithoutArticleInput> | MouvementStockCreateWithoutArticleInput[] | MouvementStockUncheckedCreateWithoutArticleInput[]
    connectOrCreate?: MouvementStockCreateOrConnectWithoutArticleInput | MouvementStockCreateOrConnectWithoutArticleInput[]
    upsert?: MouvementStockUpsertWithWhereUniqueWithoutArticleInput | MouvementStockUpsertWithWhereUniqueWithoutArticleInput[]
    createMany?: MouvementStockCreateManyArticleInputEnvelope
    set?: MouvementStockWhereUniqueInput | MouvementStockWhereUniqueInput[]
    disconnect?: MouvementStockWhereUniqueInput | MouvementStockWhereUniqueInput[]
    delete?: MouvementStockWhereUniqueInput | MouvementStockWhereUniqueInput[]
    connect?: MouvementStockWhereUniqueInput | MouvementStockWhereUniqueInput[]
    update?: MouvementStockUpdateWithWhereUniqueWithoutArticleInput | MouvementStockUpdateWithWhereUniqueWithoutArticleInput[]
    updateMany?: MouvementStockUpdateManyWithWhereWithoutArticleInput | MouvementStockUpdateManyWithWhereWithoutArticleInput[]
    deleteMany?: MouvementStockScalarWhereInput | MouvementStockScalarWhereInput[]
  }

  export type LigneCommandeFournisseurUpdateManyWithoutArticleNestedInput = {
    create?: XOR<LigneCommandeFournisseurCreateWithoutArticleInput, LigneCommandeFournisseurUncheckedCreateWithoutArticleInput> | LigneCommandeFournisseurCreateWithoutArticleInput[] | LigneCommandeFournisseurUncheckedCreateWithoutArticleInput[]
    connectOrCreate?: LigneCommandeFournisseurCreateOrConnectWithoutArticleInput | LigneCommandeFournisseurCreateOrConnectWithoutArticleInput[]
    upsert?: LigneCommandeFournisseurUpsertWithWhereUniqueWithoutArticleInput | LigneCommandeFournisseurUpsertWithWhereUniqueWithoutArticleInput[]
    createMany?: LigneCommandeFournisseurCreateManyArticleInputEnvelope
    set?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    disconnect?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    delete?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    connect?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    update?: LigneCommandeFournisseurUpdateWithWhereUniqueWithoutArticleInput | LigneCommandeFournisseurUpdateWithWhereUniqueWithoutArticleInput[]
    updateMany?: LigneCommandeFournisseurUpdateManyWithWhereWithoutArticleInput | LigneCommandeFournisseurUpdateManyWithWhereWithoutArticleInput[]
    deleteMany?: LigneCommandeFournisseurScalarWhereInput | LigneCommandeFournisseurScalarWhereInput[]
  }

  export type LigneCommandeClientUpdateManyWithoutArticleNestedInput = {
    create?: XOR<LigneCommandeClientCreateWithoutArticleInput, LigneCommandeClientUncheckedCreateWithoutArticleInput> | LigneCommandeClientCreateWithoutArticleInput[] | LigneCommandeClientUncheckedCreateWithoutArticleInput[]
    connectOrCreate?: LigneCommandeClientCreateOrConnectWithoutArticleInput | LigneCommandeClientCreateOrConnectWithoutArticleInput[]
    upsert?: LigneCommandeClientUpsertWithWhereUniqueWithoutArticleInput | LigneCommandeClientUpsertWithWhereUniqueWithoutArticleInput[]
    createMany?: LigneCommandeClientCreateManyArticleInputEnvelope
    set?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    disconnect?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    delete?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    connect?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    update?: LigneCommandeClientUpdateWithWhereUniqueWithoutArticleInput | LigneCommandeClientUpdateWithWhereUniqueWithoutArticleInput[]
    updateMany?: LigneCommandeClientUpdateManyWithWhereWithoutArticleInput | LigneCommandeClientUpdateManyWithWhereWithoutArticleInput[]
    deleteMany?: LigneCommandeClientScalarWhereInput | LigneCommandeClientScalarWhereInput[]
  }

  export type MouvementStockUncheckedUpdateManyWithoutArticleNestedInput = {
    create?: XOR<MouvementStockCreateWithoutArticleInput, MouvementStockUncheckedCreateWithoutArticleInput> | MouvementStockCreateWithoutArticleInput[] | MouvementStockUncheckedCreateWithoutArticleInput[]
    connectOrCreate?: MouvementStockCreateOrConnectWithoutArticleInput | MouvementStockCreateOrConnectWithoutArticleInput[]
    upsert?: MouvementStockUpsertWithWhereUniqueWithoutArticleInput | MouvementStockUpsertWithWhereUniqueWithoutArticleInput[]
    createMany?: MouvementStockCreateManyArticleInputEnvelope
    set?: MouvementStockWhereUniqueInput | MouvementStockWhereUniqueInput[]
    disconnect?: MouvementStockWhereUniqueInput | MouvementStockWhereUniqueInput[]
    delete?: MouvementStockWhereUniqueInput | MouvementStockWhereUniqueInput[]
    connect?: MouvementStockWhereUniqueInput | MouvementStockWhereUniqueInput[]
    update?: MouvementStockUpdateWithWhereUniqueWithoutArticleInput | MouvementStockUpdateWithWhereUniqueWithoutArticleInput[]
    updateMany?: MouvementStockUpdateManyWithWhereWithoutArticleInput | MouvementStockUpdateManyWithWhereWithoutArticleInput[]
    deleteMany?: MouvementStockScalarWhereInput | MouvementStockScalarWhereInput[]
  }

  export type LigneCommandeFournisseurUncheckedUpdateManyWithoutArticleNestedInput = {
    create?: XOR<LigneCommandeFournisseurCreateWithoutArticleInput, LigneCommandeFournisseurUncheckedCreateWithoutArticleInput> | LigneCommandeFournisseurCreateWithoutArticleInput[] | LigneCommandeFournisseurUncheckedCreateWithoutArticleInput[]
    connectOrCreate?: LigneCommandeFournisseurCreateOrConnectWithoutArticleInput | LigneCommandeFournisseurCreateOrConnectWithoutArticleInput[]
    upsert?: LigneCommandeFournisseurUpsertWithWhereUniqueWithoutArticleInput | LigneCommandeFournisseurUpsertWithWhereUniqueWithoutArticleInput[]
    createMany?: LigneCommandeFournisseurCreateManyArticleInputEnvelope
    set?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    disconnect?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    delete?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    connect?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    update?: LigneCommandeFournisseurUpdateWithWhereUniqueWithoutArticleInput | LigneCommandeFournisseurUpdateWithWhereUniqueWithoutArticleInput[]
    updateMany?: LigneCommandeFournisseurUpdateManyWithWhereWithoutArticleInput | LigneCommandeFournisseurUpdateManyWithWhereWithoutArticleInput[]
    deleteMany?: LigneCommandeFournisseurScalarWhereInput | LigneCommandeFournisseurScalarWhereInput[]
  }

  export type LigneCommandeClientUncheckedUpdateManyWithoutArticleNestedInput = {
    create?: XOR<LigneCommandeClientCreateWithoutArticleInput, LigneCommandeClientUncheckedCreateWithoutArticleInput> | LigneCommandeClientCreateWithoutArticleInput[] | LigneCommandeClientUncheckedCreateWithoutArticleInput[]
    connectOrCreate?: LigneCommandeClientCreateOrConnectWithoutArticleInput | LigneCommandeClientCreateOrConnectWithoutArticleInput[]
    upsert?: LigneCommandeClientUpsertWithWhereUniqueWithoutArticleInput | LigneCommandeClientUpsertWithWhereUniqueWithoutArticleInput[]
    createMany?: LigneCommandeClientCreateManyArticleInputEnvelope
    set?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    disconnect?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    delete?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    connect?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    update?: LigneCommandeClientUpdateWithWhereUniqueWithoutArticleInput | LigneCommandeClientUpdateWithWhereUniqueWithoutArticleInput[]
    updateMany?: LigneCommandeClientUpdateManyWithWhereWithoutArticleInput | LigneCommandeClientUpdateManyWithWhereWithoutArticleInput[]
    deleteMany?: LigneCommandeClientScalarWhereInput | LigneCommandeClientScalarWhereInput[]
  }

  export type ArticleCreateNestedOneWithoutMouvementsInput = {
    create?: XOR<ArticleCreateWithoutMouvementsInput, ArticleUncheckedCreateWithoutMouvementsInput>
    connectOrCreate?: ArticleCreateOrConnectWithoutMouvementsInput
    connect?: ArticleWhereUniqueInput
  }

  export type EnumTypeMouvementStockFieldUpdateOperationsInput = {
    set?: $Enums.TypeMouvementStock
  }

  export type ArticleUpdateOneRequiredWithoutMouvementsNestedInput = {
    create?: XOR<ArticleCreateWithoutMouvementsInput, ArticleUncheckedCreateWithoutMouvementsInput>
    connectOrCreate?: ArticleCreateOrConnectWithoutMouvementsInput
    upsert?: ArticleUpsertWithoutMouvementsInput
    connect?: ArticleWhereUniqueInput
    update?: XOR<XOR<ArticleUpdateToOneWithWhereWithoutMouvementsInput, ArticleUpdateWithoutMouvementsInput>, ArticleUncheckedUpdateWithoutMouvementsInput>
  }

  export type FournisseurCreateNestedOneWithoutCommandesInput = {
    create?: XOR<FournisseurCreateWithoutCommandesInput, FournisseurUncheckedCreateWithoutCommandesInput>
    connectOrCreate?: FournisseurCreateOrConnectWithoutCommandesInput
    connect?: FournisseurWhereUniqueInput
  }

  export type LigneCommandeFournisseurCreateNestedManyWithoutCommandeInput = {
    create?: XOR<LigneCommandeFournisseurCreateWithoutCommandeInput, LigneCommandeFournisseurUncheckedCreateWithoutCommandeInput> | LigneCommandeFournisseurCreateWithoutCommandeInput[] | LigneCommandeFournisseurUncheckedCreateWithoutCommandeInput[]
    connectOrCreate?: LigneCommandeFournisseurCreateOrConnectWithoutCommandeInput | LigneCommandeFournisseurCreateOrConnectWithoutCommandeInput[]
    createMany?: LigneCommandeFournisseurCreateManyCommandeInputEnvelope
    connect?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
  }

  export type LigneCommandeFournisseurUncheckedCreateNestedManyWithoutCommandeInput = {
    create?: XOR<LigneCommandeFournisseurCreateWithoutCommandeInput, LigneCommandeFournisseurUncheckedCreateWithoutCommandeInput> | LigneCommandeFournisseurCreateWithoutCommandeInput[] | LigneCommandeFournisseurUncheckedCreateWithoutCommandeInput[]
    connectOrCreate?: LigneCommandeFournisseurCreateOrConnectWithoutCommandeInput | LigneCommandeFournisseurCreateOrConnectWithoutCommandeInput[]
    createMany?: LigneCommandeFournisseurCreateManyCommandeInputEnvelope
    connect?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
  }

  export type EnumStatutCommandeFournisseurFieldUpdateOperationsInput = {
    set?: $Enums.StatutCommandeFournisseur
  }

  export type FournisseurUpdateOneRequiredWithoutCommandesNestedInput = {
    create?: XOR<FournisseurCreateWithoutCommandesInput, FournisseurUncheckedCreateWithoutCommandesInput>
    connectOrCreate?: FournisseurCreateOrConnectWithoutCommandesInput
    upsert?: FournisseurUpsertWithoutCommandesInput
    connect?: FournisseurWhereUniqueInput
    update?: XOR<XOR<FournisseurUpdateToOneWithWhereWithoutCommandesInput, FournisseurUpdateWithoutCommandesInput>, FournisseurUncheckedUpdateWithoutCommandesInput>
  }

  export type LigneCommandeFournisseurUpdateManyWithoutCommandeNestedInput = {
    create?: XOR<LigneCommandeFournisseurCreateWithoutCommandeInput, LigneCommandeFournisseurUncheckedCreateWithoutCommandeInput> | LigneCommandeFournisseurCreateWithoutCommandeInput[] | LigneCommandeFournisseurUncheckedCreateWithoutCommandeInput[]
    connectOrCreate?: LigneCommandeFournisseurCreateOrConnectWithoutCommandeInput | LigneCommandeFournisseurCreateOrConnectWithoutCommandeInput[]
    upsert?: LigneCommandeFournisseurUpsertWithWhereUniqueWithoutCommandeInput | LigneCommandeFournisseurUpsertWithWhereUniqueWithoutCommandeInput[]
    createMany?: LigneCommandeFournisseurCreateManyCommandeInputEnvelope
    set?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    disconnect?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    delete?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    connect?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    update?: LigneCommandeFournisseurUpdateWithWhereUniqueWithoutCommandeInput | LigneCommandeFournisseurUpdateWithWhereUniqueWithoutCommandeInput[]
    updateMany?: LigneCommandeFournisseurUpdateManyWithWhereWithoutCommandeInput | LigneCommandeFournisseurUpdateManyWithWhereWithoutCommandeInput[]
    deleteMany?: LigneCommandeFournisseurScalarWhereInput | LigneCommandeFournisseurScalarWhereInput[]
  }

  export type LigneCommandeFournisseurUncheckedUpdateManyWithoutCommandeNestedInput = {
    create?: XOR<LigneCommandeFournisseurCreateWithoutCommandeInput, LigneCommandeFournisseurUncheckedCreateWithoutCommandeInput> | LigneCommandeFournisseurCreateWithoutCommandeInput[] | LigneCommandeFournisseurUncheckedCreateWithoutCommandeInput[]
    connectOrCreate?: LigneCommandeFournisseurCreateOrConnectWithoutCommandeInput | LigneCommandeFournisseurCreateOrConnectWithoutCommandeInput[]
    upsert?: LigneCommandeFournisseurUpsertWithWhereUniqueWithoutCommandeInput | LigneCommandeFournisseurUpsertWithWhereUniqueWithoutCommandeInput[]
    createMany?: LigneCommandeFournisseurCreateManyCommandeInputEnvelope
    set?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    disconnect?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    delete?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    connect?: LigneCommandeFournisseurWhereUniqueInput | LigneCommandeFournisseurWhereUniqueInput[]
    update?: LigneCommandeFournisseurUpdateWithWhereUniqueWithoutCommandeInput | LigneCommandeFournisseurUpdateWithWhereUniqueWithoutCommandeInput[]
    updateMany?: LigneCommandeFournisseurUpdateManyWithWhereWithoutCommandeInput | LigneCommandeFournisseurUpdateManyWithWhereWithoutCommandeInput[]
    deleteMany?: LigneCommandeFournisseurScalarWhereInput | LigneCommandeFournisseurScalarWhereInput[]
  }

  export type CommandeFournisseurCreateNestedOneWithoutLignesInput = {
    create?: XOR<CommandeFournisseurCreateWithoutLignesInput, CommandeFournisseurUncheckedCreateWithoutLignesInput>
    connectOrCreate?: CommandeFournisseurCreateOrConnectWithoutLignesInput
    connect?: CommandeFournisseurWhereUniqueInput
  }

  export type ArticleCreateNestedOneWithoutLignesCmdFournInput = {
    create?: XOR<ArticleCreateWithoutLignesCmdFournInput, ArticleUncheckedCreateWithoutLignesCmdFournInput>
    connectOrCreate?: ArticleCreateOrConnectWithoutLignesCmdFournInput
    connect?: ArticleWhereUniqueInput
  }

  export type CommandeFournisseurUpdateOneRequiredWithoutLignesNestedInput = {
    create?: XOR<CommandeFournisseurCreateWithoutLignesInput, CommandeFournisseurUncheckedCreateWithoutLignesInput>
    connectOrCreate?: CommandeFournisseurCreateOrConnectWithoutLignesInput
    upsert?: CommandeFournisseurUpsertWithoutLignesInput
    connect?: CommandeFournisseurWhereUniqueInput
    update?: XOR<XOR<CommandeFournisseurUpdateToOneWithWhereWithoutLignesInput, CommandeFournisseurUpdateWithoutLignesInput>, CommandeFournisseurUncheckedUpdateWithoutLignesInput>
  }

  export type ArticleUpdateOneRequiredWithoutLignesCmdFournNestedInput = {
    create?: XOR<ArticleCreateWithoutLignesCmdFournInput, ArticleUncheckedCreateWithoutLignesCmdFournInput>
    connectOrCreate?: ArticleCreateOrConnectWithoutLignesCmdFournInput
    upsert?: ArticleUpsertWithoutLignesCmdFournInput
    connect?: ArticleWhereUniqueInput
    update?: XOR<XOR<ArticleUpdateToOneWithWhereWithoutLignesCmdFournInput, ArticleUpdateWithoutLignesCmdFournInput>, ArticleUncheckedUpdateWithoutLignesCmdFournInput>
  }

  export type ClientCreateNestedOneWithoutCommandesInput = {
    create?: XOR<ClientCreateWithoutCommandesInput, ClientUncheckedCreateWithoutCommandesInput>
    connectOrCreate?: ClientCreateOrConnectWithoutCommandesInput
    connect?: ClientWhereUniqueInput
  }

  export type LigneCommandeClientCreateNestedManyWithoutCommandeInput = {
    create?: XOR<LigneCommandeClientCreateWithoutCommandeInput, LigneCommandeClientUncheckedCreateWithoutCommandeInput> | LigneCommandeClientCreateWithoutCommandeInput[] | LigneCommandeClientUncheckedCreateWithoutCommandeInput[]
    connectOrCreate?: LigneCommandeClientCreateOrConnectWithoutCommandeInput | LigneCommandeClientCreateOrConnectWithoutCommandeInput[]
    createMany?: LigneCommandeClientCreateManyCommandeInputEnvelope
    connect?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
  }

  export type LigneCommandeClientUncheckedCreateNestedManyWithoutCommandeInput = {
    create?: XOR<LigneCommandeClientCreateWithoutCommandeInput, LigneCommandeClientUncheckedCreateWithoutCommandeInput> | LigneCommandeClientCreateWithoutCommandeInput[] | LigneCommandeClientUncheckedCreateWithoutCommandeInput[]
    connectOrCreate?: LigneCommandeClientCreateOrConnectWithoutCommandeInput | LigneCommandeClientCreateOrConnectWithoutCommandeInput[]
    createMany?: LigneCommandeClientCreateManyCommandeInputEnvelope
    connect?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
  }

  export type EnumStatutCommandeClientFieldUpdateOperationsInput = {
    set?: $Enums.StatutCommandeClient
  }

  export type ClientUpdateOneRequiredWithoutCommandesNestedInput = {
    create?: XOR<ClientCreateWithoutCommandesInput, ClientUncheckedCreateWithoutCommandesInput>
    connectOrCreate?: ClientCreateOrConnectWithoutCommandesInput
    upsert?: ClientUpsertWithoutCommandesInput
    connect?: ClientWhereUniqueInput
    update?: XOR<XOR<ClientUpdateToOneWithWhereWithoutCommandesInput, ClientUpdateWithoutCommandesInput>, ClientUncheckedUpdateWithoutCommandesInput>
  }

  export type LigneCommandeClientUpdateManyWithoutCommandeNestedInput = {
    create?: XOR<LigneCommandeClientCreateWithoutCommandeInput, LigneCommandeClientUncheckedCreateWithoutCommandeInput> | LigneCommandeClientCreateWithoutCommandeInput[] | LigneCommandeClientUncheckedCreateWithoutCommandeInput[]
    connectOrCreate?: LigneCommandeClientCreateOrConnectWithoutCommandeInput | LigneCommandeClientCreateOrConnectWithoutCommandeInput[]
    upsert?: LigneCommandeClientUpsertWithWhereUniqueWithoutCommandeInput | LigneCommandeClientUpsertWithWhereUniqueWithoutCommandeInput[]
    createMany?: LigneCommandeClientCreateManyCommandeInputEnvelope
    set?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    disconnect?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    delete?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    connect?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    update?: LigneCommandeClientUpdateWithWhereUniqueWithoutCommandeInput | LigneCommandeClientUpdateWithWhereUniqueWithoutCommandeInput[]
    updateMany?: LigneCommandeClientUpdateManyWithWhereWithoutCommandeInput | LigneCommandeClientUpdateManyWithWhereWithoutCommandeInput[]
    deleteMany?: LigneCommandeClientScalarWhereInput | LigneCommandeClientScalarWhereInput[]
  }

  export type LigneCommandeClientUncheckedUpdateManyWithoutCommandeNestedInput = {
    create?: XOR<LigneCommandeClientCreateWithoutCommandeInput, LigneCommandeClientUncheckedCreateWithoutCommandeInput> | LigneCommandeClientCreateWithoutCommandeInput[] | LigneCommandeClientUncheckedCreateWithoutCommandeInput[]
    connectOrCreate?: LigneCommandeClientCreateOrConnectWithoutCommandeInput | LigneCommandeClientCreateOrConnectWithoutCommandeInput[]
    upsert?: LigneCommandeClientUpsertWithWhereUniqueWithoutCommandeInput | LigneCommandeClientUpsertWithWhereUniqueWithoutCommandeInput[]
    createMany?: LigneCommandeClientCreateManyCommandeInputEnvelope
    set?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    disconnect?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    delete?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    connect?: LigneCommandeClientWhereUniqueInput | LigneCommandeClientWhereUniqueInput[]
    update?: LigneCommandeClientUpdateWithWhereUniqueWithoutCommandeInput | LigneCommandeClientUpdateWithWhereUniqueWithoutCommandeInput[]
    updateMany?: LigneCommandeClientUpdateManyWithWhereWithoutCommandeInput | LigneCommandeClientUpdateManyWithWhereWithoutCommandeInput[]
    deleteMany?: LigneCommandeClientScalarWhereInput | LigneCommandeClientScalarWhereInput[]
  }

  export type CommandeClientCreateNestedOneWithoutLignesInput = {
    create?: XOR<CommandeClientCreateWithoutLignesInput, CommandeClientUncheckedCreateWithoutLignesInput>
    connectOrCreate?: CommandeClientCreateOrConnectWithoutLignesInput
    connect?: CommandeClientWhereUniqueInput
  }

  export type ArticleCreateNestedOneWithoutLignesCmdClientInput = {
    create?: XOR<ArticleCreateWithoutLignesCmdClientInput, ArticleUncheckedCreateWithoutLignesCmdClientInput>
    connectOrCreate?: ArticleCreateOrConnectWithoutLignesCmdClientInput
    connect?: ArticleWhereUniqueInput
  }

  export type CommandeClientUpdateOneRequiredWithoutLignesNestedInput = {
    create?: XOR<CommandeClientCreateWithoutLignesInput, CommandeClientUncheckedCreateWithoutLignesInput>
    connectOrCreate?: CommandeClientCreateOrConnectWithoutLignesInput
    upsert?: CommandeClientUpsertWithoutLignesInput
    connect?: CommandeClientWhereUniqueInput
    update?: XOR<XOR<CommandeClientUpdateToOneWithWhereWithoutLignesInput, CommandeClientUpdateWithoutLignesInput>, CommandeClientUncheckedUpdateWithoutLignesInput>
  }

  export type ArticleUpdateOneRequiredWithoutLignesCmdClientNestedInput = {
    create?: XOR<ArticleCreateWithoutLignesCmdClientInput, ArticleUncheckedCreateWithoutLignesCmdClientInput>
    connectOrCreate?: ArticleCreateOrConnectWithoutLignesCmdClientInput
    upsert?: ArticleUpsertWithoutLignesCmdClientInput
    connect?: ArticleWhereUniqueInput
    update?: XOR<XOR<ArticleUpdateToOneWithWhereWithoutLignesCmdClientInput, ArticleUpdateWithoutLignesCmdClientInput>, ArticleUncheckedUpdateWithoutLignesCmdClientInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumFamilleTypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilleType | EnumFamilleTypeFieldRefInput<$PrismaModel> | null
    in?: $Enums.FamilleType[] | ListEnumFamilleTypeFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.FamilleType[] | ListEnumFamilleTypeFieldRefInput<$PrismaModel> | null
    not?: NestedEnumFamilleTypeNullableFilter<$PrismaModel> | $Enums.FamilleType | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedEnumFamilleTypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.FamilleType | EnumFamilleTypeFieldRefInput<$PrismaModel> | null
    in?: $Enums.FamilleType[] | ListEnumFamilleTypeFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.FamilleType[] | ListEnumFamilleTypeFieldRefInput<$PrismaModel> | null
    not?: NestedEnumFamilleTypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.FamilleType | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumFamilleTypeNullableFilter<$PrismaModel>
    _max?: NestedEnumFamilleTypeNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumTypeMouvementStockFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeMouvementStock | EnumTypeMouvementStockFieldRefInput<$PrismaModel>
    in?: $Enums.TypeMouvementStock[] | ListEnumTypeMouvementStockFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeMouvementStock[] | ListEnumTypeMouvementStockFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeMouvementStockFilter<$PrismaModel> | $Enums.TypeMouvementStock
  }

  export type NestedEnumTypeMouvementStockWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TypeMouvementStock | EnumTypeMouvementStockFieldRefInput<$PrismaModel>
    in?: $Enums.TypeMouvementStock[] | ListEnumTypeMouvementStockFieldRefInput<$PrismaModel>
    notIn?: $Enums.TypeMouvementStock[] | ListEnumTypeMouvementStockFieldRefInput<$PrismaModel>
    not?: NestedEnumTypeMouvementStockWithAggregatesFilter<$PrismaModel> | $Enums.TypeMouvementStock
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTypeMouvementStockFilter<$PrismaModel>
    _max?: NestedEnumTypeMouvementStockFilter<$PrismaModel>
  }

  export type NestedEnumStatutCommandeFournisseurFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutCommandeFournisseur | EnumStatutCommandeFournisseurFieldRefInput<$PrismaModel>
    in?: $Enums.StatutCommandeFournisseur[] | ListEnumStatutCommandeFournisseurFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutCommandeFournisseur[] | ListEnumStatutCommandeFournisseurFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutCommandeFournisseurFilter<$PrismaModel> | $Enums.StatutCommandeFournisseur
  }

  export type NestedEnumStatutCommandeFournisseurWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutCommandeFournisseur | EnumStatutCommandeFournisseurFieldRefInput<$PrismaModel>
    in?: $Enums.StatutCommandeFournisseur[] | ListEnumStatutCommandeFournisseurFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutCommandeFournisseur[] | ListEnumStatutCommandeFournisseurFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutCommandeFournisseurWithAggregatesFilter<$PrismaModel> | $Enums.StatutCommandeFournisseur
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatutCommandeFournisseurFilter<$PrismaModel>
    _max?: NestedEnumStatutCommandeFournisseurFilter<$PrismaModel>
  }

  export type NestedEnumStatutCommandeClientFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutCommandeClient | EnumStatutCommandeClientFieldRefInput<$PrismaModel>
    in?: $Enums.StatutCommandeClient[] | ListEnumStatutCommandeClientFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutCommandeClient[] | ListEnumStatutCommandeClientFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutCommandeClientFilter<$PrismaModel> | $Enums.StatutCommandeClient
  }

  export type NestedEnumStatutCommandeClientWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutCommandeClient | EnumStatutCommandeClientFieldRefInput<$PrismaModel>
    in?: $Enums.StatutCommandeClient[] | ListEnumStatutCommandeClientFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutCommandeClient[] | ListEnumStatutCommandeClientFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutCommandeClientWithAggregatesFilter<$PrismaModel> | $Enums.StatutCommandeClient
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatutCommandeClientFilter<$PrismaModel>
    _max?: NestedEnumStatutCommandeClientFilter<$PrismaModel>
  }

  export type ArticleCreateWithoutFamilleInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    maison: MaisonCreateNestedOneWithoutArticlesInput
    fournisseur: FournisseurCreateNestedOneWithoutArticlesInput
    mouvements?: MouvementStockCreateNestedManyWithoutArticleInput
    lignesCmdFourn?: LigneCommandeFournisseurCreateNestedManyWithoutArticleInput
    lignesCmdClient?: LigneCommandeClientCreateNestedManyWithoutArticleInput
  }

  export type ArticleUncheckedCreateWithoutFamilleInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    maisonId: string
    fournisseurId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mouvements?: MouvementStockUncheckedCreateNestedManyWithoutArticleInput
    lignesCmdFourn?: LigneCommandeFournisseurUncheckedCreateNestedManyWithoutArticleInput
    lignesCmdClient?: LigneCommandeClientUncheckedCreateNestedManyWithoutArticleInput
  }

  export type ArticleCreateOrConnectWithoutFamilleInput = {
    where: ArticleWhereUniqueInput
    create: XOR<ArticleCreateWithoutFamilleInput, ArticleUncheckedCreateWithoutFamilleInput>
  }

  export type ArticleCreateManyFamilleInputEnvelope = {
    data: ArticleCreateManyFamilleInput | ArticleCreateManyFamilleInput[]
    skipDuplicates?: boolean
  }

  export type ArticleUpsertWithWhereUniqueWithoutFamilleInput = {
    where: ArticleWhereUniqueInput
    update: XOR<ArticleUpdateWithoutFamilleInput, ArticleUncheckedUpdateWithoutFamilleInput>
    create: XOR<ArticleCreateWithoutFamilleInput, ArticleUncheckedCreateWithoutFamilleInput>
  }

  export type ArticleUpdateWithWhereUniqueWithoutFamilleInput = {
    where: ArticleWhereUniqueInput
    data: XOR<ArticleUpdateWithoutFamilleInput, ArticleUncheckedUpdateWithoutFamilleInput>
  }

  export type ArticleUpdateManyWithWhereWithoutFamilleInput = {
    where: ArticleScalarWhereInput
    data: XOR<ArticleUpdateManyMutationInput, ArticleUncheckedUpdateManyWithoutFamilleInput>
  }

  export type ArticleScalarWhereInput = {
    AND?: ArticleScalarWhereInput | ArticleScalarWhereInput[]
    OR?: ArticleScalarWhereInput[]
    NOT?: ArticleScalarWhereInput | ArticleScalarWhereInput[]
    id?: StringFilter<"Article"> | string
    libelle?: StringFilter<"Article"> | string
    reference?: StringFilter<"Article"> | string
    annee?: IntNullableFilter<"Article"> | number | null
    prixUnitaire?: DecimalFilter<"Article"> | Decimal | DecimalJsLike | number | string
    prixCarton?: DecimalNullableFilter<"Article"> | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFilter<"Article"> | number
    photoUrl?: StringNullableFilter<"Article"> | string | null
    familleId?: StringFilter<"Article"> | string
    maisonId?: StringFilter<"Article"> | string
    fournisseurId?: StringFilter<"Article"> | string
    createdAt?: DateTimeFilter<"Article"> | Date | string
    updatedAt?: DateTimeFilter<"Article"> | Date | string
  }

  export type ArticleCreateWithoutMaisonInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    famille: FamilleCreateNestedOneWithoutArticlesInput
    fournisseur: FournisseurCreateNestedOneWithoutArticlesInput
    mouvements?: MouvementStockCreateNestedManyWithoutArticleInput
    lignesCmdFourn?: LigneCommandeFournisseurCreateNestedManyWithoutArticleInput
    lignesCmdClient?: LigneCommandeClientCreateNestedManyWithoutArticleInput
  }

  export type ArticleUncheckedCreateWithoutMaisonInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    familleId: string
    fournisseurId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mouvements?: MouvementStockUncheckedCreateNestedManyWithoutArticleInput
    lignesCmdFourn?: LigneCommandeFournisseurUncheckedCreateNestedManyWithoutArticleInput
    lignesCmdClient?: LigneCommandeClientUncheckedCreateNestedManyWithoutArticleInput
  }

  export type ArticleCreateOrConnectWithoutMaisonInput = {
    where: ArticleWhereUniqueInput
    create: XOR<ArticleCreateWithoutMaisonInput, ArticleUncheckedCreateWithoutMaisonInput>
  }

  export type ArticleCreateManyMaisonInputEnvelope = {
    data: ArticleCreateManyMaisonInput | ArticleCreateManyMaisonInput[]
    skipDuplicates?: boolean
  }

  export type ArticleUpsertWithWhereUniqueWithoutMaisonInput = {
    where: ArticleWhereUniqueInput
    update: XOR<ArticleUpdateWithoutMaisonInput, ArticleUncheckedUpdateWithoutMaisonInput>
    create: XOR<ArticleCreateWithoutMaisonInput, ArticleUncheckedCreateWithoutMaisonInput>
  }

  export type ArticleUpdateWithWhereUniqueWithoutMaisonInput = {
    where: ArticleWhereUniqueInput
    data: XOR<ArticleUpdateWithoutMaisonInput, ArticleUncheckedUpdateWithoutMaisonInput>
  }

  export type ArticleUpdateManyWithWhereWithoutMaisonInput = {
    where: ArticleScalarWhereInput
    data: XOR<ArticleUpdateManyMutationInput, ArticleUncheckedUpdateManyWithoutMaisonInput>
  }

  export type CommandeFournisseurCreateWithoutFournisseurInput = {
    id?: string
    statut?: $Enums.StatutCommandeFournisseur
    createdAt?: Date | string
    updatedAt?: Date | string
    lignes?: LigneCommandeFournisseurCreateNestedManyWithoutCommandeInput
  }

  export type CommandeFournisseurUncheckedCreateWithoutFournisseurInput = {
    id?: string
    statut?: $Enums.StatutCommandeFournisseur
    createdAt?: Date | string
    updatedAt?: Date | string
    lignes?: LigneCommandeFournisseurUncheckedCreateNestedManyWithoutCommandeInput
  }

  export type CommandeFournisseurCreateOrConnectWithoutFournisseurInput = {
    where: CommandeFournisseurWhereUniqueInput
    create: XOR<CommandeFournisseurCreateWithoutFournisseurInput, CommandeFournisseurUncheckedCreateWithoutFournisseurInput>
  }

  export type CommandeFournisseurCreateManyFournisseurInputEnvelope = {
    data: CommandeFournisseurCreateManyFournisseurInput | CommandeFournisseurCreateManyFournisseurInput[]
    skipDuplicates?: boolean
  }

  export type ArticleCreateWithoutFournisseurInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    famille: FamilleCreateNestedOneWithoutArticlesInput
    maison: MaisonCreateNestedOneWithoutArticlesInput
    mouvements?: MouvementStockCreateNestedManyWithoutArticleInput
    lignesCmdFourn?: LigneCommandeFournisseurCreateNestedManyWithoutArticleInput
    lignesCmdClient?: LigneCommandeClientCreateNestedManyWithoutArticleInput
  }

  export type ArticleUncheckedCreateWithoutFournisseurInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    familleId: string
    maisonId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mouvements?: MouvementStockUncheckedCreateNestedManyWithoutArticleInput
    lignesCmdFourn?: LigneCommandeFournisseurUncheckedCreateNestedManyWithoutArticleInput
    lignesCmdClient?: LigneCommandeClientUncheckedCreateNestedManyWithoutArticleInput
  }

  export type ArticleCreateOrConnectWithoutFournisseurInput = {
    where: ArticleWhereUniqueInput
    create: XOR<ArticleCreateWithoutFournisseurInput, ArticleUncheckedCreateWithoutFournisseurInput>
  }

  export type ArticleCreateManyFournisseurInputEnvelope = {
    data: ArticleCreateManyFournisseurInput | ArticleCreateManyFournisseurInput[]
    skipDuplicates?: boolean
  }

  export type CommandeFournisseurUpsertWithWhereUniqueWithoutFournisseurInput = {
    where: CommandeFournisseurWhereUniqueInput
    update: XOR<CommandeFournisseurUpdateWithoutFournisseurInput, CommandeFournisseurUncheckedUpdateWithoutFournisseurInput>
    create: XOR<CommandeFournisseurCreateWithoutFournisseurInput, CommandeFournisseurUncheckedCreateWithoutFournisseurInput>
  }

  export type CommandeFournisseurUpdateWithWhereUniqueWithoutFournisseurInput = {
    where: CommandeFournisseurWhereUniqueInput
    data: XOR<CommandeFournisseurUpdateWithoutFournisseurInput, CommandeFournisseurUncheckedUpdateWithoutFournisseurInput>
  }

  export type CommandeFournisseurUpdateManyWithWhereWithoutFournisseurInput = {
    where: CommandeFournisseurScalarWhereInput
    data: XOR<CommandeFournisseurUpdateManyMutationInput, CommandeFournisseurUncheckedUpdateManyWithoutFournisseurInput>
  }

  export type CommandeFournisseurScalarWhereInput = {
    AND?: CommandeFournisseurScalarWhereInput | CommandeFournisseurScalarWhereInput[]
    OR?: CommandeFournisseurScalarWhereInput[]
    NOT?: CommandeFournisseurScalarWhereInput | CommandeFournisseurScalarWhereInput[]
    id?: StringFilter<"CommandeFournisseur"> | string
    fournisseurId?: StringFilter<"CommandeFournisseur"> | string
    statut?: EnumStatutCommandeFournisseurFilter<"CommandeFournisseur"> | $Enums.StatutCommandeFournisseur
    createdAt?: DateTimeFilter<"CommandeFournisseur"> | Date | string
    updatedAt?: DateTimeFilter<"CommandeFournisseur"> | Date | string
  }

  export type ArticleUpsertWithWhereUniqueWithoutFournisseurInput = {
    where: ArticleWhereUniqueInput
    update: XOR<ArticleUpdateWithoutFournisseurInput, ArticleUncheckedUpdateWithoutFournisseurInput>
    create: XOR<ArticleCreateWithoutFournisseurInput, ArticleUncheckedCreateWithoutFournisseurInput>
  }

  export type ArticleUpdateWithWhereUniqueWithoutFournisseurInput = {
    where: ArticleWhereUniqueInput
    data: XOR<ArticleUpdateWithoutFournisseurInput, ArticleUncheckedUpdateWithoutFournisseurInput>
  }

  export type ArticleUpdateManyWithWhereWithoutFournisseurInput = {
    where: ArticleScalarWhereInput
    data: XOR<ArticleUpdateManyMutationInput, ArticleUncheckedUpdateManyWithoutFournisseurInput>
  }

  export type CommandeClientCreateWithoutClientInput = {
    id?: string
    statut?: $Enums.StatutCommandeClient
    total?: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    lignes?: LigneCommandeClientCreateNestedManyWithoutCommandeInput
  }

  export type CommandeClientUncheckedCreateWithoutClientInput = {
    id?: string
    statut?: $Enums.StatutCommandeClient
    total?: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    lignes?: LigneCommandeClientUncheckedCreateNestedManyWithoutCommandeInput
  }

  export type CommandeClientCreateOrConnectWithoutClientInput = {
    where: CommandeClientWhereUniqueInput
    create: XOR<CommandeClientCreateWithoutClientInput, CommandeClientUncheckedCreateWithoutClientInput>
  }

  export type CommandeClientCreateManyClientInputEnvelope = {
    data: CommandeClientCreateManyClientInput | CommandeClientCreateManyClientInput[]
    skipDuplicates?: boolean
  }

  export type CommandeClientUpsertWithWhereUniqueWithoutClientInput = {
    where: CommandeClientWhereUniqueInput
    update: XOR<CommandeClientUpdateWithoutClientInput, CommandeClientUncheckedUpdateWithoutClientInput>
    create: XOR<CommandeClientCreateWithoutClientInput, CommandeClientUncheckedCreateWithoutClientInput>
  }

  export type CommandeClientUpdateWithWhereUniqueWithoutClientInput = {
    where: CommandeClientWhereUniqueInput
    data: XOR<CommandeClientUpdateWithoutClientInput, CommandeClientUncheckedUpdateWithoutClientInput>
  }

  export type CommandeClientUpdateManyWithWhereWithoutClientInput = {
    where: CommandeClientScalarWhereInput
    data: XOR<CommandeClientUpdateManyMutationInput, CommandeClientUncheckedUpdateManyWithoutClientInput>
  }

  export type CommandeClientScalarWhereInput = {
    AND?: CommandeClientScalarWhereInput | CommandeClientScalarWhereInput[]
    OR?: CommandeClientScalarWhereInput[]
    NOT?: CommandeClientScalarWhereInput | CommandeClientScalarWhereInput[]
    id?: StringFilter<"CommandeClient"> | string
    clientId?: StringFilter<"CommandeClient"> | string
    statut?: EnumStatutCommandeClientFilter<"CommandeClient"> | $Enums.StatutCommandeClient
    total?: DecimalFilter<"CommandeClient"> | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFilter<"CommandeClient"> | Date | string
    updatedAt?: DateTimeFilter<"CommandeClient"> | Date | string
  }

  export type FamilleCreateWithoutArticlesInput = {
    id?: string
    nom: string
    type?: $Enums.FamilleType | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FamilleUncheckedCreateWithoutArticlesInput = {
    id?: string
    nom: string
    type?: $Enums.FamilleType | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FamilleCreateOrConnectWithoutArticlesInput = {
    where: FamilleWhereUniqueInput
    create: XOR<FamilleCreateWithoutArticlesInput, FamilleUncheckedCreateWithoutArticlesInput>
  }

  export type MaisonCreateWithoutArticlesInput = {
    id?: string
    nom: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MaisonUncheckedCreateWithoutArticlesInput = {
    id?: string
    nom: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MaisonCreateOrConnectWithoutArticlesInput = {
    where: MaisonWhereUniqueInput
    create: XOR<MaisonCreateWithoutArticlesInput, MaisonUncheckedCreateWithoutArticlesInput>
  }

  export type FournisseurCreateWithoutArticlesInput = {
    id?: string
    nom: string
    email?: string | null
    telephone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    commandes?: CommandeFournisseurCreateNestedManyWithoutFournisseurInput
  }

  export type FournisseurUncheckedCreateWithoutArticlesInput = {
    id?: string
    nom: string
    email?: string | null
    telephone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    commandes?: CommandeFournisseurUncheckedCreateNestedManyWithoutFournisseurInput
  }

  export type FournisseurCreateOrConnectWithoutArticlesInput = {
    where: FournisseurWhereUniqueInput
    create: XOR<FournisseurCreateWithoutArticlesInput, FournisseurUncheckedCreateWithoutArticlesInput>
  }

  export type MouvementStockCreateWithoutArticleInput = {
    id?: string
    quantite: number
    type: $Enums.TypeMouvementStock
    motif?: string | null
    createdAt?: Date | string
  }

  export type MouvementStockUncheckedCreateWithoutArticleInput = {
    id?: string
    quantite: number
    type: $Enums.TypeMouvementStock
    motif?: string | null
    createdAt?: Date | string
  }

  export type MouvementStockCreateOrConnectWithoutArticleInput = {
    where: MouvementStockWhereUniqueInput
    create: XOR<MouvementStockCreateWithoutArticleInput, MouvementStockUncheckedCreateWithoutArticleInput>
  }

  export type MouvementStockCreateManyArticleInputEnvelope = {
    data: MouvementStockCreateManyArticleInput | MouvementStockCreateManyArticleInput[]
    skipDuplicates?: boolean
  }

  export type LigneCommandeFournisseurCreateWithoutArticleInput = {
    id?: string
    quantite: number
    prixUnitaire?: Decimal | DecimalJsLike | number | string | null
    commande: CommandeFournisseurCreateNestedOneWithoutLignesInput
  }

  export type LigneCommandeFournisseurUncheckedCreateWithoutArticleInput = {
    id?: string
    commandeId: string
    quantite: number
    prixUnitaire?: Decimal | DecimalJsLike | number | string | null
  }

  export type LigneCommandeFournisseurCreateOrConnectWithoutArticleInput = {
    where: LigneCommandeFournisseurWhereUniqueInput
    create: XOR<LigneCommandeFournisseurCreateWithoutArticleInput, LigneCommandeFournisseurUncheckedCreateWithoutArticleInput>
  }

  export type LigneCommandeFournisseurCreateManyArticleInputEnvelope = {
    data: LigneCommandeFournisseurCreateManyArticleInput | LigneCommandeFournisseurCreateManyArticleInput[]
    skipDuplicates?: boolean
  }

  export type LigneCommandeClientCreateWithoutArticleInput = {
    id?: string
    quantite: number
    prixUnitaire: Decimal | DecimalJsLike | number | string
    commande: CommandeClientCreateNestedOneWithoutLignesInput
  }

  export type LigneCommandeClientUncheckedCreateWithoutArticleInput = {
    id?: string
    commandeId: string
    quantite: number
    prixUnitaire: Decimal | DecimalJsLike | number | string
  }

  export type LigneCommandeClientCreateOrConnectWithoutArticleInput = {
    where: LigneCommandeClientWhereUniqueInput
    create: XOR<LigneCommandeClientCreateWithoutArticleInput, LigneCommandeClientUncheckedCreateWithoutArticleInput>
  }

  export type LigneCommandeClientCreateManyArticleInputEnvelope = {
    data: LigneCommandeClientCreateManyArticleInput | LigneCommandeClientCreateManyArticleInput[]
    skipDuplicates?: boolean
  }

  export type FamilleUpsertWithoutArticlesInput = {
    update: XOR<FamilleUpdateWithoutArticlesInput, FamilleUncheckedUpdateWithoutArticlesInput>
    create: XOR<FamilleCreateWithoutArticlesInput, FamilleUncheckedCreateWithoutArticlesInput>
    where?: FamilleWhereInput
  }

  export type FamilleUpdateToOneWithWhereWithoutArticlesInput = {
    where?: FamilleWhereInput
    data: XOR<FamilleUpdateWithoutArticlesInput, FamilleUncheckedUpdateWithoutArticlesInput>
  }

  export type FamilleUpdateWithoutArticlesInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    type?: NullableEnumFamilleTypeFieldUpdateOperationsInput | $Enums.FamilleType | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FamilleUncheckedUpdateWithoutArticlesInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    type?: NullableEnumFamilleTypeFieldUpdateOperationsInput | $Enums.FamilleType | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaisonUpsertWithoutArticlesInput = {
    update: XOR<MaisonUpdateWithoutArticlesInput, MaisonUncheckedUpdateWithoutArticlesInput>
    create: XOR<MaisonCreateWithoutArticlesInput, MaisonUncheckedCreateWithoutArticlesInput>
    where?: MaisonWhereInput
  }

  export type MaisonUpdateToOneWithWhereWithoutArticlesInput = {
    where?: MaisonWhereInput
    data: XOR<MaisonUpdateWithoutArticlesInput, MaisonUncheckedUpdateWithoutArticlesInput>
  }

  export type MaisonUpdateWithoutArticlesInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaisonUncheckedUpdateWithoutArticlesInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FournisseurUpsertWithoutArticlesInput = {
    update: XOR<FournisseurUpdateWithoutArticlesInput, FournisseurUncheckedUpdateWithoutArticlesInput>
    create: XOR<FournisseurCreateWithoutArticlesInput, FournisseurUncheckedCreateWithoutArticlesInput>
    where?: FournisseurWhereInput
  }

  export type FournisseurUpdateToOneWithWhereWithoutArticlesInput = {
    where?: FournisseurWhereInput
    data: XOR<FournisseurUpdateWithoutArticlesInput, FournisseurUncheckedUpdateWithoutArticlesInput>
  }

  export type FournisseurUpdateWithoutArticlesInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telephone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    commandes?: CommandeFournisseurUpdateManyWithoutFournisseurNestedInput
  }

  export type FournisseurUncheckedUpdateWithoutArticlesInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telephone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    commandes?: CommandeFournisseurUncheckedUpdateManyWithoutFournisseurNestedInput
  }

  export type MouvementStockUpsertWithWhereUniqueWithoutArticleInput = {
    where: MouvementStockWhereUniqueInput
    update: XOR<MouvementStockUpdateWithoutArticleInput, MouvementStockUncheckedUpdateWithoutArticleInput>
    create: XOR<MouvementStockCreateWithoutArticleInput, MouvementStockUncheckedCreateWithoutArticleInput>
  }

  export type MouvementStockUpdateWithWhereUniqueWithoutArticleInput = {
    where: MouvementStockWhereUniqueInput
    data: XOR<MouvementStockUpdateWithoutArticleInput, MouvementStockUncheckedUpdateWithoutArticleInput>
  }

  export type MouvementStockUpdateManyWithWhereWithoutArticleInput = {
    where: MouvementStockScalarWhereInput
    data: XOR<MouvementStockUpdateManyMutationInput, MouvementStockUncheckedUpdateManyWithoutArticleInput>
  }

  export type MouvementStockScalarWhereInput = {
    AND?: MouvementStockScalarWhereInput | MouvementStockScalarWhereInput[]
    OR?: MouvementStockScalarWhereInput[]
    NOT?: MouvementStockScalarWhereInput | MouvementStockScalarWhereInput[]
    id?: StringFilter<"MouvementStock"> | string
    articleId?: StringFilter<"MouvementStock"> | string
    quantite?: IntFilter<"MouvementStock"> | number
    type?: EnumTypeMouvementStockFilter<"MouvementStock"> | $Enums.TypeMouvementStock
    motif?: StringNullableFilter<"MouvementStock"> | string | null
    createdAt?: DateTimeFilter<"MouvementStock"> | Date | string
  }

  export type LigneCommandeFournisseurUpsertWithWhereUniqueWithoutArticleInput = {
    where: LigneCommandeFournisseurWhereUniqueInput
    update: XOR<LigneCommandeFournisseurUpdateWithoutArticleInput, LigneCommandeFournisseurUncheckedUpdateWithoutArticleInput>
    create: XOR<LigneCommandeFournisseurCreateWithoutArticleInput, LigneCommandeFournisseurUncheckedCreateWithoutArticleInput>
  }

  export type LigneCommandeFournisseurUpdateWithWhereUniqueWithoutArticleInput = {
    where: LigneCommandeFournisseurWhereUniqueInput
    data: XOR<LigneCommandeFournisseurUpdateWithoutArticleInput, LigneCommandeFournisseurUncheckedUpdateWithoutArticleInput>
  }

  export type LigneCommandeFournisseurUpdateManyWithWhereWithoutArticleInput = {
    where: LigneCommandeFournisseurScalarWhereInput
    data: XOR<LigneCommandeFournisseurUpdateManyMutationInput, LigneCommandeFournisseurUncheckedUpdateManyWithoutArticleInput>
  }

  export type LigneCommandeFournisseurScalarWhereInput = {
    AND?: LigneCommandeFournisseurScalarWhereInput | LigneCommandeFournisseurScalarWhereInput[]
    OR?: LigneCommandeFournisseurScalarWhereInput[]
    NOT?: LigneCommandeFournisseurScalarWhereInput | LigneCommandeFournisseurScalarWhereInput[]
    id?: StringFilter<"LigneCommandeFournisseur"> | string
    commandeId?: StringFilter<"LigneCommandeFournisseur"> | string
    articleId?: StringFilter<"LigneCommandeFournisseur"> | string
    quantite?: IntFilter<"LigneCommandeFournisseur"> | number
    prixUnitaire?: DecimalNullableFilter<"LigneCommandeFournisseur"> | Decimal | DecimalJsLike | number | string | null
  }

  export type LigneCommandeClientUpsertWithWhereUniqueWithoutArticleInput = {
    where: LigneCommandeClientWhereUniqueInput
    update: XOR<LigneCommandeClientUpdateWithoutArticleInput, LigneCommandeClientUncheckedUpdateWithoutArticleInput>
    create: XOR<LigneCommandeClientCreateWithoutArticleInput, LigneCommandeClientUncheckedCreateWithoutArticleInput>
  }

  export type LigneCommandeClientUpdateWithWhereUniqueWithoutArticleInput = {
    where: LigneCommandeClientWhereUniqueInput
    data: XOR<LigneCommandeClientUpdateWithoutArticleInput, LigneCommandeClientUncheckedUpdateWithoutArticleInput>
  }

  export type LigneCommandeClientUpdateManyWithWhereWithoutArticleInput = {
    where: LigneCommandeClientScalarWhereInput
    data: XOR<LigneCommandeClientUpdateManyMutationInput, LigneCommandeClientUncheckedUpdateManyWithoutArticleInput>
  }

  export type LigneCommandeClientScalarWhereInput = {
    AND?: LigneCommandeClientScalarWhereInput | LigneCommandeClientScalarWhereInput[]
    OR?: LigneCommandeClientScalarWhereInput[]
    NOT?: LigneCommandeClientScalarWhereInput | LigneCommandeClientScalarWhereInput[]
    id?: StringFilter<"LigneCommandeClient"> | string
    commandeId?: StringFilter<"LigneCommandeClient"> | string
    articleId?: StringFilter<"LigneCommandeClient"> | string
    quantite?: IntFilter<"LigneCommandeClient"> | number
    prixUnitaire?: DecimalFilter<"LigneCommandeClient"> | Decimal | DecimalJsLike | number | string
  }

  export type ArticleCreateWithoutMouvementsInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    famille: FamilleCreateNestedOneWithoutArticlesInput
    maison: MaisonCreateNestedOneWithoutArticlesInput
    fournisseur: FournisseurCreateNestedOneWithoutArticlesInput
    lignesCmdFourn?: LigneCommandeFournisseurCreateNestedManyWithoutArticleInput
    lignesCmdClient?: LigneCommandeClientCreateNestedManyWithoutArticleInput
  }

  export type ArticleUncheckedCreateWithoutMouvementsInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    familleId: string
    maisonId: string
    fournisseurId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    lignesCmdFourn?: LigneCommandeFournisseurUncheckedCreateNestedManyWithoutArticleInput
    lignesCmdClient?: LigneCommandeClientUncheckedCreateNestedManyWithoutArticleInput
  }

  export type ArticleCreateOrConnectWithoutMouvementsInput = {
    where: ArticleWhereUniqueInput
    create: XOR<ArticleCreateWithoutMouvementsInput, ArticleUncheckedCreateWithoutMouvementsInput>
  }

  export type ArticleUpsertWithoutMouvementsInput = {
    update: XOR<ArticleUpdateWithoutMouvementsInput, ArticleUncheckedUpdateWithoutMouvementsInput>
    create: XOR<ArticleCreateWithoutMouvementsInput, ArticleUncheckedCreateWithoutMouvementsInput>
    where?: ArticleWhereInput
  }

  export type ArticleUpdateToOneWithWhereWithoutMouvementsInput = {
    where?: ArticleWhereInput
    data: XOR<ArticleUpdateWithoutMouvementsInput, ArticleUncheckedUpdateWithoutMouvementsInput>
  }

  export type ArticleUpdateWithoutMouvementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    famille?: FamilleUpdateOneRequiredWithoutArticlesNestedInput
    maison?: MaisonUpdateOneRequiredWithoutArticlesNestedInput
    fournisseur?: FournisseurUpdateOneRequiredWithoutArticlesNestedInput
    lignesCmdFourn?: LigneCommandeFournisseurUpdateManyWithoutArticleNestedInput
    lignesCmdClient?: LigneCommandeClientUpdateManyWithoutArticleNestedInput
  }

  export type ArticleUncheckedUpdateWithoutMouvementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    familleId?: StringFieldUpdateOperationsInput | string
    maisonId?: StringFieldUpdateOperationsInput | string
    fournisseurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lignesCmdFourn?: LigneCommandeFournisseurUncheckedUpdateManyWithoutArticleNestedInput
    lignesCmdClient?: LigneCommandeClientUncheckedUpdateManyWithoutArticleNestedInput
  }

  export type FournisseurCreateWithoutCommandesInput = {
    id?: string
    nom: string
    email?: string | null
    telephone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    articles?: ArticleCreateNestedManyWithoutFournisseurInput
  }

  export type FournisseurUncheckedCreateWithoutCommandesInput = {
    id?: string
    nom: string
    email?: string | null
    telephone?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    articles?: ArticleUncheckedCreateNestedManyWithoutFournisseurInput
  }

  export type FournisseurCreateOrConnectWithoutCommandesInput = {
    where: FournisseurWhereUniqueInput
    create: XOR<FournisseurCreateWithoutCommandesInput, FournisseurUncheckedCreateWithoutCommandesInput>
  }

  export type LigneCommandeFournisseurCreateWithoutCommandeInput = {
    id?: string
    quantite: number
    prixUnitaire?: Decimal | DecimalJsLike | number | string | null
    article: ArticleCreateNestedOneWithoutLignesCmdFournInput
  }

  export type LigneCommandeFournisseurUncheckedCreateWithoutCommandeInput = {
    id?: string
    articleId: string
    quantite: number
    prixUnitaire?: Decimal | DecimalJsLike | number | string | null
  }

  export type LigneCommandeFournisseurCreateOrConnectWithoutCommandeInput = {
    where: LigneCommandeFournisseurWhereUniqueInput
    create: XOR<LigneCommandeFournisseurCreateWithoutCommandeInput, LigneCommandeFournisseurUncheckedCreateWithoutCommandeInput>
  }

  export type LigneCommandeFournisseurCreateManyCommandeInputEnvelope = {
    data: LigneCommandeFournisseurCreateManyCommandeInput | LigneCommandeFournisseurCreateManyCommandeInput[]
    skipDuplicates?: boolean
  }

  export type FournisseurUpsertWithoutCommandesInput = {
    update: XOR<FournisseurUpdateWithoutCommandesInput, FournisseurUncheckedUpdateWithoutCommandesInput>
    create: XOR<FournisseurCreateWithoutCommandesInput, FournisseurUncheckedCreateWithoutCommandesInput>
    where?: FournisseurWhereInput
  }

  export type FournisseurUpdateToOneWithWhereWithoutCommandesInput = {
    where?: FournisseurWhereInput
    data: XOR<FournisseurUpdateWithoutCommandesInput, FournisseurUncheckedUpdateWithoutCommandesInput>
  }

  export type FournisseurUpdateWithoutCommandesInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telephone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    articles?: ArticleUpdateManyWithoutFournisseurNestedInput
  }

  export type FournisseurUncheckedUpdateWithoutCommandesInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: NullableStringFieldUpdateOperationsInput | string | null
    telephone?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    articles?: ArticleUncheckedUpdateManyWithoutFournisseurNestedInput
  }

  export type LigneCommandeFournisseurUpsertWithWhereUniqueWithoutCommandeInput = {
    where: LigneCommandeFournisseurWhereUniqueInput
    update: XOR<LigneCommandeFournisseurUpdateWithoutCommandeInput, LigneCommandeFournisseurUncheckedUpdateWithoutCommandeInput>
    create: XOR<LigneCommandeFournisseurCreateWithoutCommandeInput, LigneCommandeFournisseurUncheckedCreateWithoutCommandeInput>
  }

  export type LigneCommandeFournisseurUpdateWithWhereUniqueWithoutCommandeInput = {
    where: LigneCommandeFournisseurWhereUniqueInput
    data: XOR<LigneCommandeFournisseurUpdateWithoutCommandeInput, LigneCommandeFournisseurUncheckedUpdateWithoutCommandeInput>
  }

  export type LigneCommandeFournisseurUpdateManyWithWhereWithoutCommandeInput = {
    where: LigneCommandeFournisseurScalarWhereInput
    data: XOR<LigneCommandeFournisseurUpdateManyMutationInput, LigneCommandeFournisseurUncheckedUpdateManyWithoutCommandeInput>
  }

  export type CommandeFournisseurCreateWithoutLignesInput = {
    id?: string
    statut?: $Enums.StatutCommandeFournisseur
    createdAt?: Date | string
    updatedAt?: Date | string
    fournisseur: FournisseurCreateNestedOneWithoutCommandesInput
  }

  export type CommandeFournisseurUncheckedCreateWithoutLignesInput = {
    id?: string
    fournisseurId: string
    statut?: $Enums.StatutCommandeFournisseur
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CommandeFournisseurCreateOrConnectWithoutLignesInput = {
    where: CommandeFournisseurWhereUniqueInput
    create: XOR<CommandeFournisseurCreateWithoutLignesInput, CommandeFournisseurUncheckedCreateWithoutLignesInput>
  }

  export type ArticleCreateWithoutLignesCmdFournInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    famille: FamilleCreateNestedOneWithoutArticlesInput
    maison: MaisonCreateNestedOneWithoutArticlesInput
    fournisseur: FournisseurCreateNestedOneWithoutArticlesInput
    mouvements?: MouvementStockCreateNestedManyWithoutArticleInput
    lignesCmdClient?: LigneCommandeClientCreateNestedManyWithoutArticleInput
  }

  export type ArticleUncheckedCreateWithoutLignesCmdFournInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    familleId: string
    maisonId: string
    fournisseurId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mouvements?: MouvementStockUncheckedCreateNestedManyWithoutArticleInput
    lignesCmdClient?: LigneCommandeClientUncheckedCreateNestedManyWithoutArticleInput
  }

  export type ArticleCreateOrConnectWithoutLignesCmdFournInput = {
    where: ArticleWhereUniqueInput
    create: XOR<ArticleCreateWithoutLignesCmdFournInput, ArticleUncheckedCreateWithoutLignesCmdFournInput>
  }

  export type CommandeFournisseurUpsertWithoutLignesInput = {
    update: XOR<CommandeFournisseurUpdateWithoutLignesInput, CommandeFournisseurUncheckedUpdateWithoutLignesInput>
    create: XOR<CommandeFournisseurCreateWithoutLignesInput, CommandeFournisseurUncheckedCreateWithoutLignesInput>
    where?: CommandeFournisseurWhereInput
  }

  export type CommandeFournisseurUpdateToOneWithWhereWithoutLignesInput = {
    where?: CommandeFournisseurWhereInput
    data: XOR<CommandeFournisseurUpdateWithoutLignesInput, CommandeFournisseurUncheckedUpdateWithoutLignesInput>
  }

  export type CommandeFournisseurUpdateWithoutLignesInput = {
    id?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeFournisseurFieldUpdateOperationsInput | $Enums.StatutCommandeFournisseur
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fournisseur?: FournisseurUpdateOneRequiredWithoutCommandesNestedInput
  }

  export type CommandeFournisseurUncheckedUpdateWithoutLignesInput = {
    id?: StringFieldUpdateOperationsInput | string
    fournisseurId?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeFournisseurFieldUpdateOperationsInput | $Enums.StatutCommandeFournisseur
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArticleUpsertWithoutLignesCmdFournInput = {
    update: XOR<ArticleUpdateWithoutLignesCmdFournInput, ArticleUncheckedUpdateWithoutLignesCmdFournInput>
    create: XOR<ArticleCreateWithoutLignesCmdFournInput, ArticleUncheckedCreateWithoutLignesCmdFournInput>
    where?: ArticleWhereInput
  }

  export type ArticleUpdateToOneWithWhereWithoutLignesCmdFournInput = {
    where?: ArticleWhereInput
    data: XOR<ArticleUpdateWithoutLignesCmdFournInput, ArticleUncheckedUpdateWithoutLignesCmdFournInput>
  }

  export type ArticleUpdateWithoutLignesCmdFournInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    famille?: FamilleUpdateOneRequiredWithoutArticlesNestedInput
    maison?: MaisonUpdateOneRequiredWithoutArticlesNestedInput
    fournisseur?: FournisseurUpdateOneRequiredWithoutArticlesNestedInput
    mouvements?: MouvementStockUpdateManyWithoutArticleNestedInput
    lignesCmdClient?: LigneCommandeClientUpdateManyWithoutArticleNestedInput
  }

  export type ArticleUncheckedUpdateWithoutLignesCmdFournInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    familleId?: StringFieldUpdateOperationsInput | string
    maisonId?: StringFieldUpdateOperationsInput | string
    fournisseurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mouvements?: MouvementStockUncheckedUpdateManyWithoutArticleNestedInput
    lignesCmdClient?: LigneCommandeClientUncheckedUpdateManyWithoutArticleNestedInput
  }

  export type ClientCreateWithoutCommandesInput = {
    id?: string
    email: string
    nom?: string | null
    adresse?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ClientUncheckedCreateWithoutCommandesInput = {
    id?: string
    email: string
    nom?: string | null
    adresse?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ClientCreateOrConnectWithoutCommandesInput = {
    where: ClientWhereUniqueInput
    create: XOR<ClientCreateWithoutCommandesInput, ClientUncheckedCreateWithoutCommandesInput>
  }

  export type LigneCommandeClientCreateWithoutCommandeInput = {
    id?: string
    quantite: number
    prixUnitaire: Decimal | DecimalJsLike | number | string
    article: ArticleCreateNestedOneWithoutLignesCmdClientInput
  }

  export type LigneCommandeClientUncheckedCreateWithoutCommandeInput = {
    id?: string
    articleId: string
    quantite: number
    prixUnitaire: Decimal | DecimalJsLike | number | string
  }

  export type LigneCommandeClientCreateOrConnectWithoutCommandeInput = {
    where: LigneCommandeClientWhereUniqueInput
    create: XOR<LigneCommandeClientCreateWithoutCommandeInput, LigneCommandeClientUncheckedCreateWithoutCommandeInput>
  }

  export type LigneCommandeClientCreateManyCommandeInputEnvelope = {
    data: LigneCommandeClientCreateManyCommandeInput | LigneCommandeClientCreateManyCommandeInput[]
    skipDuplicates?: boolean
  }

  export type ClientUpsertWithoutCommandesInput = {
    update: XOR<ClientUpdateWithoutCommandesInput, ClientUncheckedUpdateWithoutCommandesInput>
    create: XOR<ClientCreateWithoutCommandesInput, ClientUncheckedCreateWithoutCommandesInput>
    where?: ClientWhereInput
  }

  export type ClientUpdateToOneWithWhereWithoutCommandesInput = {
    where?: ClientWhereInput
    data: XOR<ClientUpdateWithoutCommandesInput, ClientUncheckedUpdateWithoutCommandesInput>
  }

  export type ClientUpdateWithoutCommandesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ClientUncheckedUpdateWithoutCommandesInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nom?: NullableStringFieldUpdateOperationsInput | string | null
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LigneCommandeClientUpsertWithWhereUniqueWithoutCommandeInput = {
    where: LigneCommandeClientWhereUniqueInput
    update: XOR<LigneCommandeClientUpdateWithoutCommandeInput, LigneCommandeClientUncheckedUpdateWithoutCommandeInput>
    create: XOR<LigneCommandeClientCreateWithoutCommandeInput, LigneCommandeClientUncheckedCreateWithoutCommandeInput>
  }

  export type LigneCommandeClientUpdateWithWhereUniqueWithoutCommandeInput = {
    where: LigneCommandeClientWhereUniqueInput
    data: XOR<LigneCommandeClientUpdateWithoutCommandeInput, LigneCommandeClientUncheckedUpdateWithoutCommandeInput>
  }

  export type LigneCommandeClientUpdateManyWithWhereWithoutCommandeInput = {
    where: LigneCommandeClientScalarWhereInput
    data: XOR<LigneCommandeClientUpdateManyMutationInput, LigneCommandeClientUncheckedUpdateManyWithoutCommandeInput>
  }

  export type CommandeClientCreateWithoutLignesInput = {
    id?: string
    statut?: $Enums.StatutCommandeClient
    total?: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
    client: ClientCreateNestedOneWithoutCommandesInput
  }

  export type CommandeClientUncheckedCreateWithoutLignesInput = {
    id?: string
    clientId: string
    statut?: $Enums.StatutCommandeClient
    total?: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CommandeClientCreateOrConnectWithoutLignesInput = {
    where: CommandeClientWhereUniqueInput
    create: XOR<CommandeClientCreateWithoutLignesInput, CommandeClientUncheckedCreateWithoutLignesInput>
  }

  export type ArticleCreateWithoutLignesCmdClientInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    famille: FamilleCreateNestedOneWithoutArticlesInput
    maison: MaisonCreateNestedOneWithoutArticlesInput
    fournisseur: FournisseurCreateNestedOneWithoutArticlesInput
    mouvements?: MouvementStockCreateNestedManyWithoutArticleInput
    lignesCmdFourn?: LigneCommandeFournisseurCreateNestedManyWithoutArticleInput
  }

  export type ArticleUncheckedCreateWithoutLignesCmdClientInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    familleId: string
    maisonId: string
    fournisseurId: string
    createdAt?: Date | string
    updatedAt?: Date | string
    mouvements?: MouvementStockUncheckedCreateNestedManyWithoutArticleInput
    lignesCmdFourn?: LigneCommandeFournisseurUncheckedCreateNestedManyWithoutArticleInput
  }

  export type ArticleCreateOrConnectWithoutLignesCmdClientInput = {
    where: ArticleWhereUniqueInput
    create: XOR<ArticleCreateWithoutLignesCmdClientInput, ArticleUncheckedCreateWithoutLignesCmdClientInput>
  }

  export type CommandeClientUpsertWithoutLignesInput = {
    update: XOR<CommandeClientUpdateWithoutLignesInput, CommandeClientUncheckedUpdateWithoutLignesInput>
    create: XOR<CommandeClientCreateWithoutLignesInput, CommandeClientUncheckedCreateWithoutLignesInput>
    where?: CommandeClientWhereInput
  }

  export type CommandeClientUpdateToOneWithWhereWithoutLignesInput = {
    where?: CommandeClientWhereInput
    data: XOR<CommandeClientUpdateWithoutLignesInput, CommandeClientUncheckedUpdateWithoutLignesInput>
  }

  export type CommandeClientUpdateWithoutLignesInput = {
    id?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeClientFieldUpdateOperationsInput | $Enums.StatutCommandeClient
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    client?: ClientUpdateOneRequiredWithoutCommandesNestedInput
  }

  export type CommandeClientUncheckedUpdateWithoutLignesInput = {
    id?: StringFieldUpdateOperationsInput | string
    clientId?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeClientFieldUpdateOperationsInput | $Enums.StatutCommandeClient
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArticleUpsertWithoutLignesCmdClientInput = {
    update: XOR<ArticleUpdateWithoutLignesCmdClientInput, ArticleUncheckedUpdateWithoutLignesCmdClientInput>
    create: XOR<ArticleCreateWithoutLignesCmdClientInput, ArticleUncheckedCreateWithoutLignesCmdClientInput>
    where?: ArticleWhereInput
  }

  export type ArticleUpdateToOneWithWhereWithoutLignesCmdClientInput = {
    where?: ArticleWhereInput
    data: XOR<ArticleUpdateWithoutLignesCmdClientInput, ArticleUncheckedUpdateWithoutLignesCmdClientInput>
  }

  export type ArticleUpdateWithoutLignesCmdClientInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    famille?: FamilleUpdateOneRequiredWithoutArticlesNestedInput
    maison?: MaisonUpdateOneRequiredWithoutArticlesNestedInput
    fournisseur?: FournisseurUpdateOneRequiredWithoutArticlesNestedInput
    mouvements?: MouvementStockUpdateManyWithoutArticleNestedInput
    lignesCmdFourn?: LigneCommandeFournisseurUpdateManyWithoutArticleNestedInput
  }

  export type ArticleUncheckedUpdateWithoutLignesCmdClientInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    familleId?: StringFieldUpdateOperationsInput | string
    maisonId?: StringFieldUpdateOperationsInput | string
    fournisseurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mouvements?: MouvementStockUncheckedUpdateManyWithoutArticleNestedInput
    lignesCmdFourn?: LigneCommandeFournisseurUncheckedUpdateManyWithoutArticleNestedInput
  }

  export type ArticleCreateManyFamilleInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    maisonId: string
    fournisseurId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ArticleUpdateWithoutFamilleInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    maison?: MaisonUpdateOneRequiredWithoutArticlesNestedInput
    fournisseur?: FournisseurUpdateOneRequiredWithoutArticlesNestedInput
    mouvements?: MouvementStockUpdateManyWithoutArticleNestedInput
    lignesCmdFourn?: LigneCommandeFournisseurUpdateManyWithoutArticleNestedInput
    lignesCmdClient?: LigneCommandeClientUpdateManyWithoutArticleNestedInput
  }

  export type ArticleUncheckedUpdateWithoutFamilleInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    maisonId?: StringFieldUpdateOperationsInput | string
    fournisseurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mouvements?: MouvementStockUncheckedUpdateManyWithoutArticleNestedInput
    lignesCmdFourn?: LigneCommandeFournisseurUncheckedUpdateManyWithoutArticleNestedInput
    lignesCmdClient?: LigneCommandeClientUncheckedUpdateManyWithoutArticleNestedInput
  }

  export type ArticleUncheckedUpdateManyWithoutFamilleInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    maisonId?: StringFieldUpdateOperationsInput | string
    fournisseurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArticleCreateManyMaisonInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    familleId: string
    fournisseurId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ArticleUpdateWithoutMaisonInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    famille?: FamilleUpdateOneRequiredWithoutArticlesNestedInput
    fournisseur?: FournisseurUpdateOneRequiredWithoutArticlesNestedInput
    mouvements?: MouvementStockUpdateManyWithoutArticleNestedInput
    lignesCmdFourn?: LigneCommandeFournisseurUpdateManyWithoutArticleNestedInput
    lignesCmdClient?: LigneCommandeClientUpdateManyWithoutArticleNestedInput
  }

  export type ArticleUncheckedUpdateWithoutMaisonInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    familleId?: StringFieldUpdateOperationsInput | string
    fournisseurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mouvements?: MouvementStockUncheckedUpdateManyWithoutArticleNestedInput
    lignesCmdFourn?: LigneCommandeFournisseurUncheckedUpdateManyWithoutArticleNestedInput
    lignesCmdClient?: LigneCommandeClientUncheckedUpdateManyWithoutArticleNestedInput
  }

  export type ArticleUncheckedUpdateManyWithoutMaisonInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    familleId?: StringFieldUpdateOperationsInput | string
    fournisseurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommandeFournisseurCreateManyFournisseurInput = {
    id?: string
    statut?: $Enums.StatutCommandeFournisseur
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ArticleCreateManyFournisseurInput = {
    id?: string
    libelle: string
    reference: string
    annee?: number | null
    prixUnitaire: Decimal | DecimalJsLike | number | string
    prixCarton?: Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: number
    photoUrl?: string | null
    familleId: string
    maisonId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CommandeFournisseurUpdateWithoutFournisseurInput = {
    id?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeFournisseurFieldUpdateOperationsInput | $Enums.StatutCommandeFournisseur
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lignes?: LigneCommandeFournisseurUpdateManyWithoutCommandeNestedInput
  }

  export type CommandeFournisseurUncheckedUpdateWithoutFournisseurInput = {
    id?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeFournisseurFieldUpdateOperationsInput | $Enums.StatutCommandeFournisseur
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lignes?: LigneCommandeFournisseurUncheckedUpdateManyWithoutCommandeNestedInput
  }

  export type CommandeFournisseurUncheckedUpdateManyWithoutFournisseurInput = {
    id?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeFournisseurFieldUpdateOperationsInput | $Enums.StatutCommandeFournisseur
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArticleUpdateWithoutFournisseurInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    famille?: FamilleUpdateOneRequiredWithoutArticlesNestedInput
    maison?: MaisonUpdateOneRequiredWithoutArticlesNestedInput
    mouvements?: MouvementStockUpdateManyWithoutArticleNestedInput
    lignesCmdFourn?: LigneCommandeFournisseurUpdateManyWithoutArticleNestedInput
    lignesCmdClient?: LigneCommandeClientUpdateManyWithoutArticleNestedInput
  }

  export type ArticleUncheckedUpdateWithoutFournisseurInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    familleId?: StringFieldUpdateOperationsInput | string
    maisonId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mouvements?: MouvementStockUncheckedUpdateManyWithoutArticleNestedInput
    lignesCmdFourn?: LigneCommandeFournisseurUncheckedUpdateManyWithoutArticleNestedInput
    lignesCmdClient?: LigneCommandeClientUncheckedUpdateManyWithoutArticleNestedInput
  }

  export type ArticleUncheckedUpdateManyWithoutFournisseurInput = {
    id?: StringFieldUpdateOperationsInput | string
    libelle?: StringFieldUpdateOperationsInput | string
    reference?: StringFieldUpdateOperationsInput | string
    annee?: NullableIntFieldUpdateOperationsInput | number | null
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    prixCarton?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    seuilMinimum?: IntFieldUpdateOperationsInput | number
    photoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    familleId?: StringFieldUpdateOperationsInput | string
    maisonId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommandeClientCreateManyClientInput = {
    id?: string
    statut?: $Enums.StatutCommandeClient
    total?: Decimal | DecimalJsLike | number | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CommandeClientUpdateWithoutClientInput = {
    id?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeClientFieldUpdateOperationsInput | $Enums.StatutCommandeClient
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lignes?: LigneCommandeClientUpdateManyWithoutCommandeNestedInput
  }

  export type CommandeClientUncheckedUpdateWithoutClientInput = {
    id?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeClientFieldUpdateOperationsInput | $Enums.StatutCommandeClient
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lignes?: LigneCommandeClientUncheckedUpdateManyWithoutCommandeNestedInput
  }

  export type CommandeClientUncheckedUpdateManyWithoutClientInput = {
    id?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutCommandeClientFieldUpdateOperationsInput | $Enums.StatutCommandeClient
    total?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MouvementStockCreateManyArticleInput = {
    id?: string
    quantite: number
    type: $Enums.TypeMouvementStock
    motif?: string | null
    createdAt?: Date | string
  }

  export type LigneCommandeFournisseurCreateManyArticleInput = {
    id?: string
    commandeId: string
    quantite: number
    prixUnitaire?: Decimal | DecimalJsLike | number | string | null
  }

  export type LigneCommandeClientCreateManyArticleInput = {
    id?: string
    commandeId: string
    quantite: number
    prixUnitaire: Decimal | DecimalJsLike | number | string
  }

  export type MouvementStockUpdateWithoutArticleInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    type?: EnumTypeMouvementStockFieldUpdateOperationsInput | $Enums.TypeMouvementStock
    motif?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MouvementStockUncheckedUpdateWithoutArticleInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    type?: EnumTypeMouvementStockFieldUpdateOperationsInput | $Enums.TypeMouvementStock
    motif?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MouvementStockUncheckedUpdateManyWithoutArticleInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    type?: EnumTypeMouvementStockFieldUpdateOperationsInput | $Enums.TypeMouvementStock
    motif?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LigneCommandeFournisseurUpdateWithoutArticleInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    commande?: CommandeFournisseurUpdateOneRequiredWithoutLignesNestedInput
  }

  export type LigneCommandeFournisseurUncheckedUpdateWithoutArticleInput = {
    id?: StringFieldUpdateOperationsInput | string
    commandeId?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type LigneCommandeFournisseurUncheckedUpdateManyWithoutArticleInput = {
    id?: StringFieldUpdateOperationsInput | string
    commandeId?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type LigneCommandeClientUpdateWithoutArticleInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    commande?: CommandeClientUpdateOneRequiredWithoutLignesNestedInput
  }

  export type LigneCommandeClientUncheckedUpdateWithoutArticleInput = {
    id?: StringFieldUpdateOperationsInput | string
    commandeId?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type LigneCommandeClientUncheckedUpdateManyWithoutArticleInput = {
    id?: StringFieldUpdateOperationsInput | string
    commandeId?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type LigneCommandeFournisseurCreateManyCommandeInput = {
    id?: string
    articleId: string
    quantite: number
    prixUnitaire?: Decimal | DecimalJsLike | number | string | null
  }

  export type LigneCommandeFournisseurUpdateWithoutCommandeInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    article?: ArticleUpdateOneRequiredWithoutLignesCmdFournNestedInput
  }

  export type LigneCommandeFournisseurUncheckedUpdateWithoutCommandeInput = {
    id?: StringFieldUpdateOperationsInput | string
    articleId?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type LigneCommandeFournisseurUncheckedUpdateManyWithoutCommandeInput = {
    id?: StringFieldUpdateOperationsInput | string
    articleId?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type LigneCommandeClientCreateManyCommandeInput = {
    id?: string
    articleId: string
    quantite: number
    prixUnitaire: Decimal | DecimalJsLike | number | string
  }

  export type LigneCommandeClientUpdateWithoutCommandeInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    article?: ArticleUpdateOneRequiredWithoutLignesCmdClientNestedInput
  }

  export type LigneCommandeClientUncheckedUpdateWithoutCommandeInput = {
    id?: StringFieldUpdateOperationsInput | string
    articleId?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }

  export type LigneCommandeClientUncheckedUpdateManyWithoutCommandeInput = {
    id?: StringFieldUpdateOperationsInput | string
    articleId?: StringFieldUpdateOperationsInput | string
    quantite?: IntFieldUpdateOperationsInput | number
    prixUnitaire?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}