const UI = {
    toast(msg, type = 'info') {
        const el = document.createElement('div');
        el.className = `alert alert-${type} position-fixed top-0 end-0 m-3`;
        el.style.zIndex = 2000; el.textContent = msg;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 2000);
    },

    tablaSolicitudes(targetId, rows) {
        const t = document.getElementById(targetId);
        t.innerHTML = `
      <div class="table-responsive">
        <table class="table table-sm align-middle table-hover">
          <thead><tr>
            <th>ID</th><th>Archivo</th><th>Horas solicitadas</th><th>Estado</th><th>Horas aprob.</th><th>Créditos</th><th>Obs.</th>
          </tr></thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <td>${r.id}</td>
                <td><a href="#">${r.archivo}</a></td>
                <td>${r.horasSolicitadas || 0}</td>
                <td>${UI.badge(r.estado)}</td>
                <td>${r.horasAprobadas || 0}</td>
                <td>${r.creditosOtorgados || 0}</td>
                <td>${r.observaciones || ''}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>`;
    },

    tablaAdminPendientes(targetId, rows, handlers) {
        const t = document.getElementById(targetId);
        t.innerHTML = `
      <div class="table-responsive">
        <table class="table table-sm align-middle table-hover">
          <thead><tr>
            <th>ID</th><th>Matrícula</th><th>Categoría</th><th>Archivo</th><th>Horas sol.</th><th>Acciones</th>
          </tr></thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <td>${r.id}</td>
                <td>${r.matricula}</td>
                <td>${UI.catName(r.categoria)}</td>
                <td><a href="#">${r.archivo}</a></td>
                <td>${r.horasSolicitadas || 0}</td>
                <td>
                  <button class="btn btn-sm btn-success me-1" aria-label="Aprobar solicitud" data-aprobar="${r.id}"><i class="bi bi-check2"></i> Aprobar</button>
                  <button class="btn btn-sm btn-outline-danger" aria-label="Rechazar solicitud" data-rechazar="${r.id}"><i class="bi bi-x-lg"></i> Rechazar</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>`;

        t.querySelectorAll('[data-aprobar]').forEach(b => {
            b.addEventListener('click', () => handlers.onAprobar(parseInt(b.dataset.aprobar, 10)));
        });
        t.querySelectorAll('[data-rechazar]').forEach(b => {
            b.addEventListener('click', () => handlers.onRechazar(parseInt(b.dataset.rechazar, 10)));
        });
    },

    tablaAdminHist(targetId, rows) {
        const t = document.getElementById(targetId);
        t.innerHTML = `
      <div class="table-responsive">
        <table class="table table-sm align-middle table-hover">
          <thead><tr>
            <th>ID</th><th>Matrícula</th><th>Categoría</th><th>Archivo</th>
            <th>Estado</th><th>Horas aprob.</th><th>Créditos</th><th>Obs.</th>
          </tr></thead>
          <tbody>
            ${rows.map(r => `
              <tr>
                <td>${r.id}</td>
                <td>${r.matricula}</td>
                <td>${UI.catName(r.categoria)}</td>
                <td><a href="#">${r.archivo}</a></td>
                <td>${UI.badge(r.estado)}</td>
                <td>${r.horasAprobadas || 0}</td>
                <td>${r.creditosOtorgados || 0}</td>
                <td>${r.observaciones || ''}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>`;
    },

    badge(e) {
        const map = { pendiente: 'warning', aprobado: 'success', rechazado: 'danger' };
        const c = map[e] || 'secondary';
        return `<span class="badge text-bg-${c} text-uppercase">${e}</span>`;
    },
    catName(k) {
        return k === 'extraescolares' ? 'Extraescolares'
            : k === 'tutorias' ? 'Tutorías'
                : 'Proyecto/Participación';
    },

    _modals: {},
    openModal(id) { const m = new bootstrap.Modal(document.getElementById(id)); UI._modals[id] = m; m.show(); },
    closeModal(id) { UI._modals[id]?.hide(); }
};
