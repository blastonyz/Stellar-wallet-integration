import {Address} from '@stellar/stellar-sdk';
import { Buffer } from 'buffer';

    /**
 * Storage keys for the data associated with the allowlist extension
 */
 export type AllowListStorageKey =
  /**
   * Stores the allowed status of an account
   */
  { tag: "Allowed"; values: readonly [string] };

/**
 * Error Enum: ClaimIssuerError
 */
export const ClaimIssuerError = {
  /**
   * Signature data length does not match the expected scheme.
   */
  350 : { message: "SigDataMismatch" },
  /**
   * The provided key is empty.
   */
  351 : { message: "KeyIsEmpty" },
  /**
   * The key is already allowed for the specified topic.
   */
  352 : { message: "KeyAlreadyAllowed" },
  /**
   * The specified key was not found in the allowed keys.
   */
  353 : { message: "KeyNotFound" },
  /**
   * The claim issuer is not allowed to sign claims about the specified
   * claim topic.
   */
  354 : { message: "NotAllowed" },
  /**
   * Maximum limit exceeded (keys per topic or registries per key).
   */
  355 : { message: "LimitExceeded" },
  /**
   * No signing keys found for the specified claim topic.
   */
  356 : { message: "NoKeysForTopic" },
  /**
   * Invalid claim data encoding.
   */
  357 : { message: "InvalidClaimDataExpiration" },
  /**
   * Recovery of the Secp256k1 public key failed.
   */
  358 : { message: "Secp256k1RecoveryFailed" },
  /**
   * Indicates overflow when adding two values.
   */
  359 : { message: "MathOverflow" }
}

/**
 * Hook types for modular compliance system.
 *
 * Each hook type represents a specific event or validation point
 * where compliance modules can be executed.
 */
 export type ComplianceHook =
  /**
   * Called after tokens are successfully transferred from one wallet to
   * another. Modules registered for this hook can update their state
   * based on transfer events.
   */
  { tag: "Transferred"; values: void } |
  /**
   * Called after tokens are successfully created/minted to a wallet.
   * Modules registered for this hook can update their state based on minting
   * events.
   */
  { tag: "Created"; values: void } |
  /**
   * Called after tokens are successfully destroyed/burned from a wallet.
   * Modules registered for this hook can update their state based on burning
   * events.
   */
  { tag: "Destroyed"; values: void } |
  /**
   * Called during transfer validation to check if a transfer should be
   * allowed. Modules registered for this hook can implement transfer
   * restrictions. This is a READ-only operation and should not modify
   * state.
   */
  { tag: "CanTransfer"; values: void } |
  /**
   * Called during mint validation to check if a mint operation should be
   * allowed. Modules registered for this hook can implement transfer
   * restrictions. This is a READ-only operation and should not modify
   * state.
   */
  { tag: "CanCreate"; values: void };

/**
 * Error Enum: ComplianceError
 */
export const ComplianceError = {
  /**
   * Indicates a module is already registered for this hook.
   */
  360 : { message: "ModuleAlreadyRegistered" },
  /**
   * Indicates a module is not registered for this hook.
   */
  361 : { message: "ModuleNotRegistered" },
  /**
   * Indicates a module bound is exceeded.
   */
  362 : { message: "ModuleBoundExceeded" },
  /**
   * Indicates a token is not bound to this compliance contract.
   */
  363 : { message: "TokenNotBound" }
}

/**
 * Struct: OwnerTokensKey
 */
export interface OwnerTokensKey {
  index: number;
  owner: string;
}

/**
 * Storage keys for the data associated with the enumerable extension of
 * `NonFungibleToken`
 */
 export type NFTEnumerableStorageKey =
  { tag: "TotalSupply"; values: void } |
  { tag: "OwnerTokens"; values: readonly [OwnerTokensKey] } |
  { tag: "OwnerTokensIndex"; values: readonly [number] } |
  { tag: "GlobalTokens"; values: readonly [number] } |
  { tag: "GlobalTokensIndex"; values: readonly [number] };

/**
 * Storage container for royalty information
 */
export interface RoyaltyInfo {
  basis_points: number;
  receiver: string;
}

/**
 * Storage keys for royalty data
 */
 export type NFTRoyaltiesStorageKey =
  { tag: "DefaultRoyalty"; values: void } |
  { tag: "TokenRoyalty"; values: readonly [number] };

/**
 * Represents a document with its metadata.
 */
export interface Document {
  /**
   * The hash of the document contents.
   */
  document_hash: Buffer;
  /**
   * Timestamp when the document was last modified.
   */
  timestamp: bigint;
  /**
   * The URI where the document can be accessed.
   */
  uri: string;
}

/**
 * Storage keys for document management.
 */
 export type DocumentStorageKey =
  /**
   * Maps document name to its global index.
   */
  { tag: "Index"; values: readonly [Buffer] } |
  /**
   * Maps bucket index to a vector of (name, document) tuples.
   */
  { tag: "Bucket"; values: readonly [number] } |
  /**
   * Total count of documents.
   */
  { tag: "Count"; values: void };

/**
 * Error Enum: ClaimTopicsAndIssuersError
 */
export const ClaimTopicsAndIssuersError = {
  /**
   * Indicates a non-existent claim topic.
   */
  370 : { message: "ClaimTopicDoesNotExist" },
  /**
   * Indicates a non-existent trusted issuer.
   */
  371 : { message: "IssuerDoesNotExist" },
  /**
   * Indicates a claim topic already exists.
   */
  372 : { message: "ClaimTopicAlreadyExists" },
  /**
   * Indicates a trusted issuer already exists.
   */
  373 : { message: "IssuerAlreadyExists" },
  /**
   * Indicates max claim topics limit is reached.
   */
  374 : { message: "MaxClaimTopicsLimitReached" },
  /**
   * Indicates max trusted issuers limit is reached.
   */
  375 : { message: "MaxIssuersLimitReached" },
  /**
   * Indicates claim topics set provided for the issuer cannot be empty.
   */
  376 : { message: "ClaimTopicsSetCannotBeEmpty" }
}

/**
 * Storage key that maps to [`AllowanceData`]
 */
export interface AllowanceKey {
  owner: string;
  spender: string;
}

/**
 * Storage container for the amount of tokens for which an allowance is granted
 * and the ledger number at which this allowance expires.
 */
export interface AllowanceData {
  amount: bigint;
  live_until_ledger: number;
}

/**
 * Storage keys for the data associated with `FungibleToken`
 */
 export type StorageKey =
  { tag: "TotalSupply"; values: void } |
  { tag: "Balance"; values: readonly [string] } |
  { tag: "Allowance"; values: readonly [AllowanceKey] };

/**
 * Storage container for token metadata
 */
export interface Metadata {
  decimals: number;
  name: string;
  symbol: string;
}

/**
 * Represents a claim stored on-chain.
 */
export interface Claim {
  /**
   * The claim data
   */
  data: Buffer;
  /**
   * The address of the claim issuer
   */
  issuer: string;
  /**
   * The signature scheme used
   */
  scheme: number;
  /**
   * The cryptographic signature
   */
  signature: Buffer;
  /**
   * The claim topic (numeric identifier)
   */
  topic: number;
  /**
   * Optional URI for additional information
   */
  uri: string;
}

/**
 * Storage keys for the data associated with Identity Claims.
 */
 export type ClaimsStorageKey =
  /**
   * Maps claim ID to claim data
   */
  { tag: "Claim"; values: readonly [Buffer] } |
  /**
   * Maps topic to vector of claim IDs
   */
  { tag: "ClaimsByTopic"; values: readonly [number] };

/**
 * Storage keys for the data associated with `RWA` token
 */
 export type IdentityVerifierStorageKey =
  /**
   * Claim Topics and Issuers contract address
   */
  { tag: "ClaimTopicsAndIssuers"; values: void } |
  /**
   * Identity Registry Storage contract address
   */
  { tag: "IdentityRegistryStorage"; values: void };

/**
 * Storage key for accessing the SAC address
 */
 export type SACAdminGenericDataKey =
  { tag: "Sac"; values: void };

/**
 * Error Enum: RWAError
 */
export const RWAError = {
  /**
   * Indicates an error related to insufficient balance for the operation.
   */
  300 : { message: "InsufficientBalance" },
  /**
   * Indicates an error when an input must be >= 0.
   */
  301 : { message: "LessThanZero" },
  /**
   * Indicates the address is frozen and cannot perform operations.
   */
  302 : { message: "AddressFrozen" },
  /**
   * Indicates insufficient free tokens (due to partial freezing).
   */
  303 : { message: "InsufficientFreeTokens" },
  /**
   * Indicates an identity cannot be verified.
   */
  304 : { message: "IdentityVerificationFailed" },
  /**
   * Indicates the transfer does not comply with the compliance rules.
   */
  305 : { message: "TransferNotCompliant" },
  /**
   * Indicates the mint operation does not comply with the compliance rules.
   */
  306 : { message: "MintNotCompliant" },
  /**
   * Indicates the compliance contract is not set.
   */
  307 : { message: "ComplianceNotSet" },
  /**
   * Indicates the onchain ID is not set.
   */
  308 : { message: "OnchainIdNotSet" },
  /**
   * Indicates the version is not set.
   */
  309 : { message: "VersionNotSet" },
  /**
   * Indicates the claim topics and issuers contract is not set.
   */
  310 : { message: "ClaimTopicsAndIssuersNotSet" },
  /**
   * Indicates the identity registry storage contract is not set.
   */
  311 : { message: "IdentityRegistryStorageNotSet" },
  /**
   * Indicates the identity verifier contract is not set.
   */
  312 : { message: "IdentityVerifierNotSet" },
  /**
   * Indicates the old account and new account have different identities.
   */
  313 : { message: "IdentityMismatch" }
}

/**
 * Error Enum: FungibleTokenError
 */
export const FungibleTokenError = {
  /**
   * Indicates an error related to the current balance of account from which
   * tokens are expected to be transferred.
   */
  100 : { message: "InsufficientBalance" },
  /**
   * Indicates a failure with the allowance mechanism when a given spender
   * doesn't have enough allowance.
   */
  101 : { message: "InsufficientAllowance" },
  /**
   * Indicates an invalid value for `live_until_ledger` when setting an
   * allowance.
   */
  102 : { message: "InvalidLiveUntilLedger" },
  /**
   * Indicates an error when an input that must be >= 0
   */
  103 : { message: "LessThanZero" },
  /**
   * Indicates overflow when adding two values
   */
  104 : { message: "MathOverflow" },
  /**
   * Indicates access to uninitialized metadata
   */
  105 : { message: "UnsetMetadata" },
  /**
   * Indicates that the operation would have caused `total_supply` to exceed
   * the `cap`.
   */
  106 : { message: "ExceededCap" },
  /**
   * Indicates the supplied `cap` is not a valid cap value.
   */
  107 : { message: "InvalidCap" },
  /**
   * Indicates the Cap was not set.
   */
  108 : { message: "CapNotSet" },
  /**
   * Indicates the SAC address was not set.
   */
  109 : { message: "SACNotSet" },
  /**
   * Indicates a SAC address different than expected.
   */
  110 : { message: "SACAddressMismatch" },
  /**
   * Indicates a missing function parameter in the SAC contract context.
   */
  111 : { message: "SACMissingFnParam" },
  /**
   * Indicates an invalid function parameter in the SAC contract context.
   */
  112 : { message: "SACInvalidFnParam" },
  /**
   * The user is not allowed to perform this operation
   */
  113 : { message: "UserNotAllowed" },
  /**
   * The user is blocked and cannot perform this operation
   */
  114 : { message: "UserBlocked" }
}

/**
 * Error Enum: VaultTokenError
 */
export const VaultTokenError = {
  /**
   * Indicates access to uninitialized vault asset address.
   */
  400 : { message: "VaultAssetAddressNotSet" },
  /**
   * Indicates that vault asset address is already set.
   */
  401 : { message: "VaultAssetAddressAlreadySet" },
  /**
   * Indicates that vault virtual decimals offset is already set.
   */
  402 : { message: "VaultVirtualDecimalsOffsetAlreadySet" },
  /**
   * Indicates the amount is not a valid vault assets value.
   */
  403 : { message: "VaultInvalidAssetsAmount" },
  /**
   * Indicates the amount is not a valid vault shares value.
   */
  404 : { message: "VaultInvalidSharesAmount" },
  /**
   * Attempted to deposit more assets than the max amount for address.
   */
  405 : { message: "VaultExceededMaxDeposit" },
  /**
   * Attempted to mint more shares than the max amount for address.
   */
  406 : { message: "VaultExceededMaxMint" },
  /**
   * Attempted to withdraw more assets than the max amount for address.
   */
  407 : { message: "VaultExceededMaxWithdraw" },
  /**
   * Attempted to redeem more shares than the max amount for address.
   */
  408 : { message: "VaultExceededMaxRedeem" },
  /**
   * Maximum number of decimals offset exceeded
   */
  409 : { message: "VaultMaxDecimalsOffsetExceeded" },
  /**
   * Indicates overflow due to mathematical operations
   */
  410 : { message: "MathOverflow" }
}

/**
 * Represents the type of identity holder
 */
 export type IdentityType =
  { tag: "Individual"; values: void } |
  { tag: "Organization"; values: void };

/**
 * Represents different types of country relationships for individuals
 * ISO 3166-1 numeric country code
 */
 export type IndividualCountryRelation =
  /**
   * Country of residence
   */
  { tag: "Residence"; values: readonly [number] } |
  /**
   * Country of citizenship
   */
  { tag: "Citizenship"; values: readonly [number] } |
  /**
   * Country where funds originate
   */
  { tag: "SourceOfFunds"; values: readonly [number] } |
  /**
   * Tax residency (can differ from residence)
   */
  { tag: "TaxResidency"; values: readonly [number] } |
  /**
   * Custom country type for future extensions
   */
  { tag: "Custom"; values: readonly [string, number] };

/**
 * Represents different types of country relationships for organizations
 */
 export type OrganizationCountryRelation =
  /**
   * Country of incorporation/registration
   */
  { tag: "Incorporation"; values: readonly [number] } |
  /**
   * Countries where organization operates
   */
  { tag: "OperatingJurisdiction"; values: readonly [number] } |
  /**
   * Tax jurisdiction
   */
  { tag: "TaxJurisdiction"; values: readonly [number] } |
  /**
   * Country where funds originate
   */
  { tag: "SourceOfFunds"; values: readonly [number] } |
  /**
   * Custom country type for future extensions
   */
  { tag: "Custom"; values: readonly [string, number] };

/**
 * Unified country relationship that can be either individual or organizational
 */
 export type CountryRelation =
  { tag: "Individual"; values: readonly [IndividualCountryRelation] } |
  { tag: "Organization"; values: readonly [OrganizationCountryRelation] };

/**
 * A country data containing the country relationship and optional metadata
 */
export interface CountryData {
  /**
   * Type of country relationship
   */
  country: CountryRelation;
  /**
   * Optional metadata (e.g., visa type, validity period)
   */
  metadata: Map<string, string> | null;
}

/**
 * Complete identity profile containing identity type and country data
 */
export interface IdentityProfile {
  countries: Array<CountryData>;
  identity_type: IdentityType;
}

/**
 * Storage keys for the data associated with Identity Storage Registry.
 */
 export type IRSStorageKey =
  /**
   * Maps account address to identity address
   */
  { tag: "Identity"; values: readonly [string] } |
  /**
   * Maps an account to its complete identity profile
   */
  { tag: "IdentityProfile"; values: readonly [string] } |
  /**
   * Maps old account to new account after recovery
   */
  { tag: "RecoveredTo"; values: readonly [string] };

/**
 * Struct: SigningKey
 */
export interface SigningKey {
  public_key: Buffer;
  scheme: number;
}

/**
 * Storage keys for claim issuer key management.
 */
 export type ClaimIssuerStorageKey =
  /**
   * Maps Topic -> `Vec<SigningKey>`
   */
  { tag: "Topics"; values: readonly [number] } |
  /**
   * Maps SigningKey -> Vec<(Topic, Registry)>
   */
  { tag: "Pairs"; values: readonly [SigningKey] } |
  /**
   * Tracks explicitly revoked claims by claim digest
   */
  { tag: "RevokedClaim"; values: readonly [Buffer] } |
  /**
   * Tracks current nonce for a specific identity and claim topics
   */
  { tag: "ClaimNonce"; values: readonly [string, number] };

/**
 * Signature data for Ed25519 scheme.
 */
export interface Ed25519SignatureData {
  public_key: Buffer;
  signature: Buffer;
}

/**
 * Signature data for Secp256r1 scheme.
 */
export interface Secp256r1SignatureData {
  public_key: Buffer;
  signature: Buffer;
}

/**
 * Signature data for Secp256k1 scheme.
 */
export interface Secp256k1SignatureData {
  public_key: Buffer;
  recovery_id: number;
  signature: Buffer;
}

/**
 * Storage key for accessing the SAC address
 */
 export type SACAdminWrapperDataKey =
  { tag: "Sac"; values: void };

/**
 * Error codes for document management operations.
 */
export const DocumentError = {
  /**
   * The specified document was not found.
   */
  380 : { message: "DocumentNotFound" },
  /**
   * Maximum number of documents has been reached.
   */
  381 : { message: "MaxDocumentsReached" },
  /**
   * The URI exceeds the maximum allowed length.
   */
  382 : { message: "UriTooLong" }
}

/**
 * Error codes for the Token Binder system.
 */
export const TokenBinderError = {
  /**
   * The specified token was not found in the bound tokens list.
   */
  330 : { message: "TokenNotFound" },
  /**
   * Attempted to bind a token that is already bound.
   */
  331 : { message: "TokenAlreadyBound" },
  /**
   * Total token capacity (MAX_TOKENS) has been reached.
   */
  332 : { message: "MaxTokensReached" },
  /**
   * Batch bind size exceeded.
   */
  333 : { message: "BindBatchTooLarge" },
  /**
   * The batch contains duplicates.
   */
  334 : { message: "BindBatchDuplicates" }
}

/**
 * Storage keys for the data associated with the consecutive extension of
 * `NonFungibleToken`
 */
 export type NFTConsecutiveStorageKey =
  { tag: "Approval"; values: readonly [number] } |
  { tag: "Owner"; values: readonly [number] } |
  { tag: "OwnershipBucket"; values: readonly [number] } |
  { tag: "BurnedToken"; values: readonly [number] };

/**
 * Storage container for the token for which an approval is granted
 * and the ledger number at which this approval expires.
 */
export interface ApprovalData {
  approved: string;
  live_until_ledger: number;
}

/**
 * Storage container for token metadata
 */
export interface Metadata {
  base_uri: string;
  name: string;
  symbol: string;
}

/**
 * Storage keys for the data associated with `NonFungibleToken`
 */
 export type NFTStorageKey =
  { tag: "Owner"; values: readonly [number] } |
  { tag: "Balance"; values: readonly [string] } |
  { tag: "Approval"; values: readonly [number] } |
  { tag: "ApprovalForAll"; values: readonly [string, string] } |
  { tag: "Metadata"; values: void };

/**
 * Union: NFTSequentialStorageKey
 */
 export type NFTSequentialStorageKey =
  { tag: "TokenIdCounter"; values: void };

/**
 * Error Enum: NonFungibleTokenError
 */
export const NonFungibleTokenError = {
  /**
   * Indicates a non-existent `token_id`.
   */
  200 : { message: "NonExistentToken" },
  /**
   * Indicates an error related to the ownership over a particular token.
   * Used in transfers.
   */
  201 : { message: "IncorrectOwner" },
  /**
   * Indicates a failure with the `operator`s approval. Used in transfers.
   */
  202 : { message: "InsufficientApproval" },
  /**
   * Indicates a failure with the `approver` of a token to be approved. Used
   * in approvals.
   */
  203 : { message: "InvalidApprover" },
  /**
   * Indicates an invalid value for `live_until_ledger` when setting
   * approvals.
   */
  204 : { message: "InvalidLiveUntilLedger" },
  /**
   * Indicates overflow when adding two values
   */
  205 : { message: "MathOverflow" },
  /**
   * Indicates all possible `token_id`s are already in use.
   */
  206 : { message: "TokenIDsAreDepleted" },
  /**
   * Indicates an invalid amount to batch mint in `consecutive` extension.
   */
  207 : { message: "InvalidAmount" },
  /**
   * Indicates the token does not exist in owner's list.
   */
  208 : { message: "TokenNotFoundInOwnerList" },
  /**
   * Indicates the token does not exist in global list.
   */
  209 : { message: "TokenNotFoundInGlobalList" },
  /**
   * Indicates access to unset metadata.
   */
  210 : { message: "UnsetMetadata" },
  /**
   * Indicates the length of the base URI exceeds the maximum allowed.
   */
  211 : { message: "BaseUriMaxLenExceeded" },
  /**
   * Indicates the royalty amount is higher than 10_000 (100%) basis points.
   */
  212 : { message: "InvalidRoyaltyAmount" },
  /**
   * Indicates the length of the name exceeds the maximum allowed.
   */
  213 : { message: "NameMaxLenExceeded" },
  /**
   * Indicates the length of the symbol exceeds the maximum allowed.
   */
  214 : { message: "SymbolMaxLenExceeded" }
}

/**
 * Error Enum: ClaimsError
 */
export const ClaimsError = {
  /**
   * Claim  ID does not exist.
   */
  340 : { message: "ClaimNotFound" },
  /**
   * Claim Issuer cannot validate the claim (revocation, signature mismatch,
   * unauthorized signing key, etc.)
   */
  341 : { message: "ClaimNotValid" }
}

/**
 * Error codes for the Identity Registry Storage system.
 */
export const IRSError = {
  /**
   * An identity already exists for the given account.
   */
  320 : { message: "IdentityOverwrite" },
  /**
   * No identity found for the given account.
   */
  321 : { message: "IdentityNotFound" },
  /**
   * Country data not found at the specified index.
   */
  322 : { message: "CountryDataNotFound" },
  /**
   * Identity can't be with empty country data list.
   */
  323 : { message: "EmptyCountryList" },
  /**
   * The maximum number of country entries has been reached.
   */
  324 : { message: "MaxCountryEntriesReached" },
  /**
   * Account has been recovered and cannot be used.
   */
  325 : { message: "AccountRecovered" },
  /**
   * Metadata has too many entries (exceeds MAX_METADATA_ENTRIES).
   */
  326 : { message: "MetadataTooManyEntries" },
  /**
   * Metadata string value is too long (exceeds MAX_METADATA_STRING_LEN).
   */
  327 : { message: "MetadataStringTooLong" }
}

/**
 * Storage keys for the data associated with the blocklist extension
 */
 export type BlockListStorageKey =
  /**
   * Stores the blocked status of an account
   */
  { tag: "Blocked"; values: readonly [string] };

/**
 * Storage keys for the token binder system.
 *
 * - Tokens are stored in buckets of 100 addresses each
 * - Each bucket is a `Vec<Address>` stored under its bucket index
 * - Total count is tracked separately
 * - When a token is unbound, the last token is moved to fill the gap
 * (swap-remove pattern)
 */
 export type TokenBinderStorageKey =
  /**
   * Maps bucket index to a vector of token addresses (max 100 per bucket)
   */
  { tag: "TokenBucket"; values: readonly [number] } |
  /**
   * Total count of bound tokens
   */
  { tag: "TotalCount"; values: void };

/**
 * Storage keys for the data associated with the vault extension
 */
 export type VaultStorageKey =
  /**
   * Stores the address of the vault's underlying asset
   */
  { tag: "AssetAddress"; values: void } |
  /**
   * Stores the virtual decimals offset of the vault
   */
  { tag: "VirtualDecimalsOffset"; values: void };

/**
 * Storage keys for the modular compliance contract.
 */
 export type ComplianceDataKey =
  /**
   * Maps ComplianceHook -> `Vec<Address>` for registered modules
   */
  { tag: "HookModules"; values: readonly [ComplianceHook] };

/**
 * Storage keys for the data associated with `RWA` token
 */
 export type RWAStorageKey =
  /**
   * Frozen status of an address (true = frozen, false = not frozen)
   */
  { tag: "AddressFrozen"; values: readonly [string] } |
  /**
   * Amount of tokens frozen for a specific address
   */
  { tag: "FrozenTokens"; values: readonly [string] } |
  /**
   * Compliance contract address
   */
  { tag: "Compliance"; values: void } |
  /**
   * OnchainID contract address
   */
  { tag: "OnchainId"; values: void } |
  /**
   * Version of the token
   */
  { tag: "Version"; values: void } |
  /**
   * Identity Verifier contract address
   */
  { tag: "IdentityVerifier"; values: void };

/**
 * Error Enum: CryptoError
 */
export const CryptoError = {
  /**
   * The merkle proof length is out of bounds.
   */
  1400 : { message: "MerkleProofOutOfBounds" },
  /**
   * The index of the leaf is out of bounds.
   */
  1401 : { message: "MerkleIndexOutOfBounds" },
  /**
   * No data in hasher state.
   */
  1402 : { message: "HasherEmptyState" }
}

/**
 * Error Enum: SorobanFixedPointError
 */
export const SorobanFixedPointError = {
  /**
   * Arithmetic overflow occurred
   */
  1500 : { message: "Overflow" },
  /**
   * Division by zero
   */
  1501 : { message: "DivisionByZero" }
}

/**
 * Rounding direction for division operations
 */
 export type Rounding =
  /**
   * Round toward negative infinity (down)
   */
  { tag: "Floor"; values: void } |
  /**
   * Round toward positive infinity (up)
   */
  { tag: "Ceil"; values: void } |
  /**
   * Round toward zero (truncation)
   */
  { tag: "Truncate"; values: void };

/**
 * Storage keys for the data associated with `MerkleDistributor`
 */
 export type MerkleDistributorStorageKey =
  /**
   * The Merkle root of the distribution tree
   */
  { tag: "Root"; values: void } |
  /**
   * Maps an index to its claimed status
   */
  { tag: "Claimed"; values: readonly [number] };

/**
 * Error Enum: MerkleDistributorError
 */
export const MerkleDistributorError = {
  /**
   * The merkle root is not set.
   */
  1300 : { message: "RootNotSet" },
  /**
   * The provided index was already claimed.
   */
  1301 : { message: "IndexAlreadyClaimed" },
  /**
   * The proof is invalid.
   */
  1302 : { message: "InvalidProof" }
}

/**
 * Storage key for the pausable state
 */
 export type PausableStorageKey =
  /**
   * Indicates whether the contract is in paused state.
   */
  { tag: "Paused"; values: void };

/**
 * Error Enum: PausableError
 */
export const PausableError = {
  /**
   * The operation failed because the contract is paused.
   */
  1000 : { message: "EnforcedPause" },
  /**
   * The operation failed because the contract is not paused.
   */
  1001 : { message: "ExpectedPause" }
}

/**
 * Error Enum: UpgradeableError
 */
export const UpgradeableError = {
  /**
   * When migration is attempted but not allowed due to upgrade state.
   */
  1100 : { message: "MigrationNotAllowed" }
}

/**
 * Error Enum: AccessControlError
 */
export const AccessControlError = {
  2000 : { message: "Unauthorized" },
  2001 : { message: "AdminNotSet" },
  2002 : { message: "IndexOutOfBounds" },
  2003 : { message: "AdminRoleNotFound" },
  2004 : { message: "RoleCountIsNotZero" },
  2005 : { message: "RoleNotFound" },
  2006 : { message: "AdminAlreadySet" },
  2007 : { message: "RoleNotHeld" },
  2008 : { message: "RoleIsEmpty" },
  2009 : { message: "TransferInProgress" },
  2010 : { message: "MaxRolesExceeded" }
}

/**
 * Storage keys for `Ownable` utility.
 */
 export type OwnableStorageKey =
  { tag: "Owner"; values: void } |
  { tag: "PendingOwner"; values: void };

/**
 * Error Enum: OwnableError
 */
export const OwnableError = {
  2100 : { message: "OwnerNotSet" },
  2101 : { message: "TransferInProgress" },
  2102 : { message: "OwnerAlreadySet" }
}

/**
 * Error Enum: RoleTransferError
 */
export const RoleTransferError = {
  2200 : { message: "NoPendingTransfer" },
  2201 : { message: "InvalidLiveUntilLedger" },
  2202 : { message: "InvalidPendingAccount" }
}
    