import fetch from "node-fetch";

const LEGAL_CONTRACTS_ENDPOINT =
  "https://termsandpolicymetadata.blob.core.windows.net/terms-and-policy-metadata";

export const fetchLegalShaFromAzure = async (
  storedAgreementSha: string | undefined
): Promise<{ upToDate: boolean; sha: string | undefined }> => {
  const dataToReturn = {
    upToDate: false,
    sha: storedAgreementSha
  };
  const azureResponse = await fetch(
    `${LEGAL_CONTRACTS_ENDPOINT}/terms-and-policy-metadata.json`,
    {
      method: "GET"
    }
  );
  if (azureResponse?.status === 200) {
    const azureResponseData: { commit: string } = await azureResponse.json();
    if (azureResponseData.commit === storedAgreementSha) {
      dataToReturn.upToDate = true;
      return dataToReturn;
    } else {
      dataToReturn.sha = azureResponseData.commit;
      return dataToReturn;
    }
  }
  return dataToReturn;
};
