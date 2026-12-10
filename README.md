วิธีรัน (แนะน​ำให้ส่ง --env-file เพื่อให้ Docker Compose แทนค่า ${DB_*} ในไฟล์ compose ได้ครบ):

    # สำหรับ dev
    docker compose --env-file ./env/.env.dev up -d

    # สำหรับ prod
    $env:ENV="prod"; docker compose --env-file ./env/.env.prod up -d                                                                                                         วิธีรัน (แนะน​ำให้ส่ง --env-file เพื่อให้ Docker Compose แทนค่า ${DB_*} ในไฟล์ compose ได้ครบ):

    # สำหรับ dev
    docker compose --env-file ./env/.env.dev up -d

    # สำหรับ prod
    $env:ENV="prod"; docker compose --env-file ./env/.env.prod up -d
