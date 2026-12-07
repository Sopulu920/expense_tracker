import ngrok from "@ngrok/ngrok";

export async function forwardToApp() {
  const forwarder = await ngrok.forward({
    addr: `localhost:${process.env.PORT}`,
    authtoken_from_env: true,
  });
  console.log(`Available at: ${forwarder.url()}`);
}
