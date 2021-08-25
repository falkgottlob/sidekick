type GoogleNames = {
  // eslint-disable-next-line @typescript-eslint/ban-types
  metadata: [Object];
  displayName: string;
  familyName: string;
  givenName: string;
  displayNameLastFirst: string;
  unstructuredName: string;
};
type GoogleEmails = {
  // eslint-disable-next-line @typescript-eslint/ban-types
  metadata: [Object];
  value: string;
};
export type GooglePersonResponse = {
  resourceName: string;
  eTag: string;
  names: GoogleNames[];
  emailAddresses: GoogleEmails[];
};
