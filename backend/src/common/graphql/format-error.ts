import type { GraphQLFormattedError } from 'graphql';

interface NestOriginalError {
  message?: string | string[];
  statusCode?: number;
}

const CODE_BY_STATUS: Record<number, string> = {
  400: 'BAD_REQUEST',
  404: 'NOT_FOUND',
};

/**
 * Nest envuelve las HttpException dentro de `originalError` y a veces informa
 * un código genérico. Acá dejamos el mensaje real y un código acorde al status
 * para que el frontend pueda mostrarlos tal cual.
 */
export function formatGraphQLError(error: GraphQLFormattedError): GraphQLFormattedError {
  const { originalError, stacktrace: _stack, ...extensions } = error.extensions ?? {};
  const original = originalError as NestOriginalError | undefined;
  const status = original?.statusCode ?? (extensions.status as number | undefined);

  const details = original?.message;
  const message = Array.isArray(details) ? details.join('. ') : (details ?? error.message);
  const code = (status && CODE_BY_STATUS[status]) ?? extensions.code;

  return { ...error, message, extensions: { ...extensions, code } };
}
