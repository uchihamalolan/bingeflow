import { afterEach, describe, expect, it } from "bun:test";

import { cleanup, render } from "@solidjs/testing-library";

import LoadingState from "../LoadingState";

describe("LoadingState component", () => {
  afterEach(() => {
    cleanup();
  });

  it("should render loading text and spinner", () => {
    const res = render(() => <LoadingState />);
    expect(res.getByText("Loading settings...")).toBeDefined();
    expect(res.container.querySelector("span")).not.toBeNull();
  });
});
