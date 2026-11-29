ln -s /home/tu_usuario_cpanel/amec_core/storage/app/public /home/tu_usuario_cpanel/public_html/storage
* * * * * /usr/local/bin/php /home/tu_usuario_cpanel/amec_core/artisan schedule:run >> /dev/null 2>&1
