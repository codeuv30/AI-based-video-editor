/**
 * Turns any failed request into { common?, username?, email?, … }.
 * Understands `{ errors: { field: msg } }`, `{ errors: [{ path, msg }] }`,
 * a flat `{ field: msg }` object, and `{ message }`.
 */
const FIELDS = ["common", "identifier", "emailOrUsername", "username", "email", "password"];

export default function toFieldErrors(error) {
  const { response } = error ?? {};
  if (!response) {
    return { common: "Can’t reach the server. Check your connection and try again." };
  }

  const { data, status } = response;
  const source = data?.errors ?? data;
  const result = {};

  if (Array.isArray(source)) {
    for (const item of source) {
      const field = item?.path ?? item?.param ?? item?.field;
      const message = item?.msg ?? item?.message;
      if (message) result[FIELDS.includes(field) ? field : "common"] ??= message;
    }
  } else if (source && typeof source === "object") {
    for (const field of FIELDS) {
      if (source[field]) result[field] = String(source[field]?.message ?? source[field]);
    }
  }

  if (result.emailOrUsername) result.identifier ??= result.emailOrUsername;

  if (!Object.keys(result).length) {
    result.common =
      (typeof data?.message === "string" && data.message) ||
      `Something went wrong (error ${status}). Try again in a moment.`;
  }

  return result;
}
