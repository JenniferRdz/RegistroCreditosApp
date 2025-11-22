const KEY_USERS = 'demo_users_v1';
const KEY_REQS = 'demo_solicitudes_v1';

const Mock = {
    seed() {
        if (!localStorage.getItem(KEY_USERS)) {
            const users = {
                alumnos: [
                    { matricula: 'I21050383', password: 'ITSM5000', nombre: 'Jennifer Rodríguez' }
                ],
                admins: [
                    { usuario: 'admin_se', password: 'Admin#2025', nombre: 'Servicios Escolares' }
                ]
            };
            localStorage.setItem(KEY_USERS, JSON.stringify(users));
        }
        if (!localStorage.getItem(KEY_REQS)) {
            localStorage.setItem(KEY_REQS, JSON.stringify([]));
        }
    },
    users() { return JSON.parse(localStorage.getItem(KEY_USERS)); },
    reqs() { return JSON.parse(localStorage.getItem(KEY_REQS)); },
    saveReqs(list) { localStorage.setItem(KEY_REQS, JSON.stringify(list)); },
    addReq(r) {
        const list = Mock.reqs();
        r.id = (list.at(-1)?.id || 0) + 1;
        r.estado = 'pendiente';
        r.observaciones = r.observaciones || '';
        r.horasAprobadas = 0;
        r.creditosOtorgados = 0;
        list.push(r);
        Mock.saveReqs(list);
    },
    updateReq(id, patch) {
        const list = Mock.reqs();
        const i = list.findIndex(x => x.id === id);
        if (i >= 0) { list[i] = { ...list[i], ...patch }; Mock.saveReqs(list); }
    }
};
Mock.seed();
