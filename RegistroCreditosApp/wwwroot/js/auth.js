const KEY_SESSION = 'demo_session_v1';

const Auth = {
    loginAlumno(matricula, pass) {
        const u = Mock.users().alumnos.find(x => x.matricula === matricula && x.password === pass);
        if (!u) return false;
        localStorage.setItem(KEY_SESSION, JSON.stringify({ rol: 'alumno', matricula, nombre: u.nombre }));
        return true;
    },
    loginAdmin(usuario, pass) {
        const u = Mock.users().admins.find(x => x.usuario === usuario && x.password === pass);
        if (!u) return false;
        localStorage.setItem(KEY_SESSION, JSON.stringify({ rol: 'admin', usuario, nombre: u.nombre }));
        return true;
    },
    session() { return JSON.parse(localStorage.getItem(KEY_SESSION) || 'null'); },
    logout() { localStorage.removeItem(KEY_SESSION); window.location.href = '/Index'; },
    require(rol) {
        const s = Auth.session();
        if (!s || s.rol !== rol) { window.location.href = '/Index'; }
    },
    currentMatricula() { return Auth.session()?.matricula; },
    paintNavUser() {
        const s = Auth.session();
        const el = document.getElementById('navUser');
        if (!el) return;
        el.textContent = s ? `${s.nombre} (${s.rol})` : 'Invitado';
    }
};
Auth.paintNavUser();
