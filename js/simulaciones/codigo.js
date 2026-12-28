/* Logos y ejemplo de código de cada simulación */
export const TECNICO = {
  cluster: {
    logos: [['proxmox', 'Proxmox VE'], ['k3s', 'k3s'], ['etcd', 'etcd'], ['longhorn', 'Longhorn'], ['postgresql', 'PostgreSQL'], ['prometheus', 'Prometheus']],
    idea: 'Con tres nodos de control, etcd necesita dos vivos para aceptar cambios. Un presupuesto de interrupción evita que un mantenimiento apague todas las réplicas a la vez.',
    codigo: ['pdb.yaml', `
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: api
spec:
  minAvailable: 1        # siempre queda una réplica atendiendo
  selector:
    matchLabels:
      app: api

# Vaciar un nodo para mantenimiento:
#   kubectl drain worker-1 --ignore-daemonsets --delete-emptydir-data
#   kubectl uncordon worker-1`],
  },
  migracion: {
    logos: [['proxmox', 'Proxmox VE'], ['k3s', 'k3s'], ['postgresql', 'PostgreSQL'], ['minio', 'MinIO'], ['gnubash', 'Bash']],
    idea: 'El corte es un script que se ensaya antes. Si cualquier paso falla, el sistema original vuelve a atender.',
    codigo: ['corte.sh', `
set -euo pipefail
trap 'reanudar_origen; echo "vuelta atrás"' ERR

copiar_en_vivo            # horas antes, sin afectar a nadie
pausar_origen             # aquí empieza el corte
copiar_lo_ultimo          # solo lo que cambió
comparar_filas_y_archivos # si no cuadra, se dispara el trap
apuntar_usuarios_a k8s    # aquí termina el corte`],
  },
  fuga: {
    logos: [['go', 'Go'], ['prometheus', 'Prometheus'], ['grafana', 'Grafana']],
    idea: 'El recolector de basura no puede liberar una goroutine que sigue esperando. Hay que avisarle que el cliente se fue.',
    codigo: ['eventos.go', `
func eventos(w http.ResponseWriter, r *http.Request) {
    ch := hub.Suscribir()
    defer hub.Cancelar(ch)          // libera el canal al salir

    for {
        select {
        case <-r.Context().Done():  // el cliente cerró: la goroutine termina
            return
        case ev := <-ch:            // sin el caso anterior, espera para siempre
            fmt.Fprintf(w, "data: %s\\n\\n", ev)
            w.(http.Flusher).Flush()
        }
    }
}

// Para encontrarla: go tool pprof http://localhost:6060/debug/pprof/goroutine`],
  },
  marcaciones: {
    logos: [['go', 'Go'], ['postgresql', 'PostgreSQL']],
    idea: 'Cada reloj tiene su propia marca de avance. Se vuelve a pedir un tramo ya leído y la base descarta lo repetido: la operación es idempotente.',
    codigo: ['marcaciones.sql', `
-- Una marcación es única por reloj, persona y momento
CREATE UNIQUE INDEX marcacion_unica
    ON marcaciones (reloj, persona, momento);

-- Se pide el historial desde la última lectura menos 72 horas
-- y lo que ya estaba se ignora sin error
INSERT INTO marcaciones (reloj, persona, momento)
VALUES ($1, $2, $3)
ON CONFLICT DO NOTHING;`],
  },
  resolucion: {
    logos: [['go', 'Go'], ['postgresql', 'PostgreSQL']],
    idea: 'La fila se bloquea durante la transacción. Dos clics simultáneos se atienden uno tras otro y el segundo ve el trabajo del primero.',
    codigo: ['numerar.sql', `
BEGIN;
-- Bloquea el documento: nadie más lo cambia hasta terminar
SELECT estado FROM resoluciones WHERE id = $1 FOR UPDATE;

UPDATE resoluciones
   SET numero = $2, estado = 'numerada'
 WHERE id = $1
   AND estado = 'aprobada'
   AND NOT EXISTS (SELECT 1 FROM vistos
                    WHERE resolucion = $1 AND firmado_en IS NULL);
-- 0 filas afectadas: falta una firma, se rechaza
COMMIT;`],
  },
};
