#!/bin/bash
# Configurar en cPanel > Cron Jobs
# Las rutas deben coincidir con tu instalación real.

/usr/local/bin/php /home/tu_usuario_cpanel/amec_core/artisan schedule:run >> /home/tu_usuario_cpanel/amec_core/storage/logs/scheduler.log 2>&1
