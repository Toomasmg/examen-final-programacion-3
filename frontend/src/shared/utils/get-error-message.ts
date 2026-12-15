import { CombinedGraphQLErrors, ServerError } from '@apollo/client/errors';

/** Traduce los errores de Apollo a un mensaje que se pueda mostrar al usuario. */
export function getErrorMessage(error: unknown): string {
  if (CombinedGraphQLErrors.is(error)) {
    return error.errors.map((graphQLError) => graphQLError.message).join('. ');
  }
  if (ServerError.is(error) || error instanceof TypeError) {
    return 'No se pudo conectar con el servidor. Verificá que el backend esté levantado.';
  }
  return error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
}
