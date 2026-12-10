export const getClientOrigin = (clientUrl) => {
    const value = clientUrl?.trim();
    return value ? new URL(value).origin : undefined;
};

const clientOrigin = getClientOrigin(process.env.CLIENT_URL);

export default clientOrigin;
