// filepath: /Users/usuario/nestjs-task-app/src/auth/interfaces/jwt-payload.interface.ts

/**
 * Interface representing the payload of a JWT token.
 */
export interface JwtPayload {
    username: string; // El nombre de usuario o email
    sub: number; // El ID del usuario
}