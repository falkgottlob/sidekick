type GoogleNames = {
  metadata: [Record<string, unknown>];
  displayName: string;
  familyName: string;
  givenName: string;
  displayNameLastFirst: string;
  unstructuredName: string;
};
type GoogleEmails = {
  metadata: [Record<string, unknown>];
  value: string;
};
export type GooglePersonResponse = {
  resourceName: string;
  eTag: string;
  names: GoogleNames[];
  emailAddresses: GoogleEmails[];
};
