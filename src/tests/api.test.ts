import { describe, expect, test } from "vitest";
import { getAPIKey } from "../api/auth";
import { IncomingHttpHeaders } from "http";

// Test cases
const testHeaders: Array<{ name: string; headers: IncomingHttpHeaders; expected: string | null }> = [
    {
        name: "Valid API key",
        headers: { authorization: "ApiKey sk_test_123456789" },
        expected: "sk_test_123456789",
    },
    {
        name: "Missing authorization header",
        headers: {},
        expected: null,
    },
    {
        name: "Empty authorization header",
        headers: { authorization: "" },
        expected: null,
    },
    {
        name: "Wrong auth scheme (Bearer)",
        headers: { authorization: "Bearer token123" },
        expected: null,
    },
    {
        name: "Wrong auth scheme (Basic)",
        headers: { authorization: "Basic dXNlcjpwYXNz" },
        expected: null,
    },
    {
        name: "Only 'ApiKey' without key",
        headers: { authorization: "ApiKey" },
        expected: null,
    },
    {
        name: "Only the key without scheme",
        headers: { authorization: "sk_test_123456789" },
        expected: null,
    },
    {
        name: "Case sensitive - lowercase 'apikey'",
        headers: { authorization: "apikey sk_test_123" },
        expected: null,
    },
    {
        name: "Case sensitive - uppercase 'APIKEY'",
        headers: { authorization: "APIKEY sk_test_123" },
        expected: null,
    },
    {
        name: "API key with special characters",
        headers: { authorization: "ApiKey sk_test_!@#$%^&*()" },
        expected: "sk_test_!@#$%^&*()",
    },
    {
        name: "API THAT WILL FAIL",
        headers: { authorization: "ApiKey FAILLLL" },
        expected: "Fail",
    },
];


describe("getAPIKey", () => {
    test.each(testHeaders)("should handle $name", ({ headers, expected }) => {
        expect(getAPIKey(headers as IncomingHttpHeaders)).toBe(expected);
    });
})