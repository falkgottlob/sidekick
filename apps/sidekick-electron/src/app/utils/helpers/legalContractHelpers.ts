const LEGAL_CONTRACTS_ENDPOINT =
  "https://sidekicklegalcontractmetadata.blob.core.windows.net/sidekick-legal-contract-metadata";

export const fetchLegalShaFromAzure = async (
  storedAgreementSha: string
): Promise<{ upToDate: boolean; sha: string }> => {
  const dataToReturn = {
    upToDate: false,
    sha: storedAgreementSha
  };
  const azureResponse = await fetch(
    `${LEGAL_CONTRACTS_ENDPOINT}/sidekick-legal-contract-metadata.json`,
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
  //what cases when response.status is not 200 do we not want to allow users to proceed?
};
