import React from "react";

import { ReactStore } from "@commure/sidekick-utils";
import { act, render, screen } from "@testing-library/react";

import { StoreProvider, useStore } from "./StoreContext";

const StoreConsumer: React.FC = () => {
  const store = useStore();
  return <div data-testid="store">{JSON.stringify(store)}</div>;
};

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore Mock data!
const INITIAL_STORE: ReactStore = {
  step: "initial store"
};

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore Mock data!
const UPDATED_STORE: ReactStore = {
  step: "updated store"
};

describe("StoreProvider", () => {
  let updateStoreCallback: (store: [ReactStore]) => void;

  beforeAll(() => {
    window.electron = {
      ...window.electron,
      fetchReactStore: jest.fn(async () => INITIAL_STORE),
      electronToReact: jest.fn(
        (_event, callback) => (updateStoreCallback = callback)
      )
    };
  });

  beforeEach(async () => {
    await act(async () => {
      render(
        <StoreProvider>
          <StoreConsumer />
        </StoreProvider>
      );
    });
  });

  it("should provide the initial store", async () => {
    expect(screen.getByTestId("store")).toHaveTextContent(
      JSON.stringify(INITIAL_STORE)
    );
  });

  it("should provide a new store when updated", async () => {
    act(() => {
      updateStoreCallback([UPDATED_STORE]);
    });

    expect(screen.getByTestId("store")).toHaveTextContent(
      JSON.stringify(UPDATED_STORE)
    );
  });
});
