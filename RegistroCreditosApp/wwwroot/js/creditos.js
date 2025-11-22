const REQ_TOTAL_CREDITOS = 5;
const REQ_TOTAL_HORAS = 100;

const TOPES = {
    extraescolares: 2,
    tutorias: 2,
    proyecto: 1
};

const Cred = {
    crearSolicitud(matricula, categoria, archivo, horasSolicitadas) {
        Mock.addReq({ matricula, categoria, archivo, horasSolicitadas });
    },
    listarAlumno(matricula, categoria) {
        return Mock.reqs().filter(r => r.matricula === matricula && r.categoria === categoria).sort((a, b) => b.id - a.id);
    },
    listarPendientes() { return Mock.reqs().filter(r => r.estado === 'pendiente').sort((a, b) => b.id - a.id); },
    listarHistorial() { return Mock.reqs().filter(r => r.estado !== 'pendiente').sort((a, b) => b.id - a.id); },

    aprobar(id, horasAprob) {
        const req = Mock.reqs().find(r => r.id === id);
        if (!req) return { ok: false, msg: 'Solicitud no encontrada' };
        if (horasAprob < 0) horasAprob = 0;

        // Créditos base por horas
        let cred = Math.floor((horasAprob || 0) / 20);

        // Tope por categoría y global por alumno
        const sum = this.sumarAlumno(req.matricula);
        const yaCategoria = sum.porCategoria[req.categoria] || 0;
        const topeCat = TOPES[req.categoria];

        const espacioCat = Math.max(0, topeCat - yaCategoria);
        if (cred > espacioCat) cred = espacioCat;

        const espacioTotal = Math.max(0, REQ_TOTAL_CREDITOS - sum.creditos);
        if (cred > espacioTotal) cred = espacioTotal;

        Mock.updateReq(id, {
            estado: 'aprobado',
            horasAprobadas: horasAprob,
            creditosOtorgados: cred
        });

        let msg = `Aprobado con ${horasAprob} h → ${cred} crédito(s).`;
        if (espacioCat === 0) msg = 'Tope de categoría alcanzado. Se aprueba en 0 créditos.';
        else if (espacioTotal === 0) msg = 'Alumno ya cumplió 5 créditos. Se aprueba en 0 créditos.';
        else if (cred !== Math.floor((horasAprob || 0) / 20)) msg += ' (ajustado por tope)';

        return { ok: true, msg };
    },

    rechazar(id, motivo) {
        Mock.updateReq(id, { estado: 'rechazado', observaciones: motivo || 'Sin motivo' });
    },

    sumarAlumno(matricula) {
        const rows = Mock.reqs().filter(r => r.matricula === matricula && r.estado === 'aprobado');
        const horas = rows.reduce((s, r) => s + (r.horasAprobadas || 0), 0);
        const creditos = rows.reduce((s, r) => s + (r.creditosOtorgados || 0), 0);
        const porCategoria = { extraescolares: 0, tutorias: 0, proyecto: 0 };
        rows.forEach(r => porCategoria[r.categoria] = (porCategoria[r.categoria] || 0) + (r.creditosOtorgados || 0));
        return { horas, creditos, porCategoria };
    }
};
