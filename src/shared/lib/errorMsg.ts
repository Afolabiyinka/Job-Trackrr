export const getErrorMessage = (err: unknown): string => {
    if (typeof err === "string") return err;

    if (!err || typeof err !== "object") {
        return "Something went wrong";
    }

    const e = err as any;

    return (
        e.response?.data?.message ||
        e.data?.message ||
        e.message ||
        "Something went wrong"
    );
};