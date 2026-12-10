import { afterEach, describe, expect, it, vi } from "vitest";
import { generateFeedbackForCompany } from "./ai.ts";

const project =
  "Develop a large-scale solar farm to provide renewable electricity to 50,000 households.";
const solarRole =
  "A company specializing in photovoltaic panel installation, grid integration, and renewable energy maintenance.";

const aiConfigured = !!(process.env.AI_BASE_URL || process.env.AI_API_KEY);

describe.skipIf(aiConfigured)("generateFeedbackForCompany with a stubbed API", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  const stubCompletion = (content: string) => {
    const fetchMock = vi.fn(async (_url: string, _init: RequestInit) =>
      Response.json({ choices: [{ message: { content } }] }),
    );
    vi.stubGlobal("fetch", fetchMock);
    return fetchMock;
  };

  const feedback = {
    relevancy: "green",
    clarity: "yellow",
    feedback: { en: "Good fit.", fi: "Hyvä sopivuus." },
  };

  it("Should skip AI when nothing is configured", async () => {
    const fetchMock = stubCompletion(JSON.stringify(feedback));
    expect(await generateFeedbackForCompany(project, solarRole)).toBeUndefined();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("Should call the configured server with a JSON schema", async () => {
    vi.stubEnv("AI_BASE_URL", "http://localhost:11434/v1/");
    vi.stubEnv("AI_API_KEY", "secret");
    vi.stubEnv("AI_MODEL", "some-model");
    const fetchMock = stubCompletion(JSON.stringify(feedback));

    expect(await generateFeedbackForCompany(project, solarRole)).toEqual(feedback);

    const [url, init] = fetchMock.mock.calls[0];
    const body = JSON.parse(init.body as string);
    expect(url).toBe("http://localhost:11434/v1/chat/completions");
    expect(init.headers).toMatchObject({ Authorization: "Bearer secret" });
    expect(body.model).toBe("some-model");
    expect(body.response_format.json_schema.schema.required).toContain("relevancy");
  });

  it("Should default to OpenAI and leave out the model and key when unset", async () => {
    vi.stubEnv("AI_API_KEY", "secret");
    const fetchMock = stubCompletion(JSON.stringify(feedback));
    await generateFeedbackForCompany(project, solarRole);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.openai.com/v1/chat/completions");
    expect(JSON.parse(init.body as string)).not.toHaveProperty("model");

    vi.stubEnv("AI_API_KEY", "");
    vi.stubEnv("AI_BASE_URL", "http://localhost:1234/v1");
    await generateFeedbackForCompany(project, solarRole);
    expect(fetchMock.mock.calls[1][1].headers).not.toHaveProperty("Authorization");
  });

  it("Should return undefined for a response that doesn't match the schema", async () => {
    vi.stubEnv("AI_BASE_URL", "http://localhost:1234/v1");
    vi.spyOn(console, "error").mockImplementation(() => {});
    stubCompletion(JSON.stringify({ relevancy: "purple" }));
    expect(await generateFeedbackForCompany(project, solarRole)).toBeUndefined();
  });
});

// Calls the real configured model, so it only runs when AI is configured.
describe.skipIf(!aiConfigured)("generateFeedbackForCompany with the configured model", () => {
  it("Should return strong fit feedback", async () => {
    const result = await generateFeedbackForCompany(project, solarRole);
    expect(result?.relevancy).toBe("green");
    expect(result?.clarity).toBe("green");
  });

  it("Should return weak fit feedback", async () => {
    const result = await generateFeedbackForCompany(
      project,
      "A marketing agency focused on social media campaigns for consumer brands.",
    );
    expect(result?.relevancy).toBe("red");
    expect(result?.clarity).toBe("green");
  });
});
