export const formatZodErrors = (issues) => {
  const errors = {};

  issues.forEach((issue) => {
    const path = issue.path.join(".");

    errors[path || "common"] = issue.message;
  });

  return errors;
};