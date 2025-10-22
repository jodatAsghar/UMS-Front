import http from './APISettings';

class AuthenticationService {
    async login(data: any) {
        return http.post('/auth/login', data);
    }

    async sendResetPasswordLink(restRequest: any) {
        return http.post('/auth/reset/email/validation', restRequest);
    }

    async validateResetToken(token: string) {
        return http.get('/auth/reset/token/validation/' + token);
    }

    async resetPassword(resetPasswordRequest: any) {
        return http.post('/auth/reset/password', resetPasswordRequest);
    }

    async setDefualtPassword(data: any) {
        return http.post('/auth/reset/password/default', data);
    }

    async updatePassword(data: any) {
        return http.post('/auth/update/password',data);
    }

      async register(data: any) {
        return http.post('/auth/register', data);
    }
}


export default new AuthenticationService();
