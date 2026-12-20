export function getPort(port?: string ) {
  if (port === undefined) {    return 4000;
  }

  if (port.trim() === "" || Number.isInteger(Number(port)) === false) {
    throw new Error(`Invalid PORT environment variable: ${port}.`);
  }

  if (Number(port) <= 0 || Number(port) > 65535) {
    throw new Error(`Invalid PORT environment variable: ${port}.`);
  }

  return Number(port);
}
