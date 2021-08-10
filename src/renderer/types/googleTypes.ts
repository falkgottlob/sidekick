type GoogleNames = {
  metadata: [Object];
  displayName: string;
  familyName: string;
  givenName: string;
  displayNameLastFirst: string;
  unstructuredName: string;
};
type GoogleEmails = {
  metadata: [Object];
  value: string;
};
export type GooglePersonResponse = {
  resourceName: string;
  eTag: string;
  names: GoogleNames[];
  emailAddresses: GoogleEmails[];
};
