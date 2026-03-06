export const apiHelper = async (url, method = "GET", body = null) => {
  try {
    const options = {
      method,
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const res = await fetch(url, options);
    return await res.json();
  } catch (error) {
    console.error(error);
    return { success: false };
  }
};