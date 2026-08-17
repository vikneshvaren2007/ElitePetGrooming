from flask import Flask
from mongoengine import connect, connection
from app.config import Config


def createApp():
    app = Flask(__name__)
    app.config.from_object(Config)

    try:
        connect(host = Config.MONGO_URI)
        if connection.get_connection():
            print(
                "Database Connected Successfully"
            )
    except Exception as e:
        print(f"Database Connection Failed :{e}")

    from app.inquiryManagement import inquiry_management_bp
    app.register_blueprint(inquiry_management_bp, url_prefix='/inquiry')

    from app.order import orderBp
    app.register_blueprint(orderBp, url_prefix='/order')

    from app.main import mainBp
    app.register_blueprint(mainBp)

    return app