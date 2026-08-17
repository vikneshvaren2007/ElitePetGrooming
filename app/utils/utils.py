from flask import jsonify
from functools import wraps
from datetime import datetime, timedelta
from models import *
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import smtplib
from app.config import Config


def success_response(message = None, data = None, status_code = 200):
    response = {"status":"success"}
    if message : response["message"]= message
    if data is not None : response["data"] = data
    return jsonify(response), status_code

def error_response(message = "An error occured", status_code = 550):
    return jsonify({"status":"error", "message":message}), status_code


# def get_user_by_id(userId):
#     user = User.objects(id = userId).first()
#     if not user:
#         return error_response("User not found", 404)
#     return user

def validate_required_fields(data, required_fields):
    missing =[field for field in required_fields if not data.get(field)]
    if missing:
        return error_response(f"Missing required fields : {', '.join(missing)}", 400)
    return None

def apply_date_filters(query, req, date_field = "addedTime"):
    start_date = req.args.get('start_date')
    end_date = req.args.get('end_date')
    today = req.args.get('today', 'false').lower() == 'true'

    if today:
        start_of_day = datetime.now().replace(hour = 0, minute = 0, second = 0, microsecond = 0)
        query = query.filter(**{f"{date_field}__gte" : start_of_day})

    elif start_date and end_date:
        start = datetime.strptime(start_date, '%Y-%m-%d')
        end = datetime.strptime(end_date, '%Y-%m-%d') + timedelta(days=1)
        query = query.filter(**{f"{date_field}__gte": start, f"{date_field}__lt": end})

    return query


def paginate_and_sort_query(query, req, columns_map, sortBy="addedTime"):
    start = int(req.args.get('start', 0))
    length = int(req.args.get('length', 10))
    order_index = int(req.args.get('order[0][column]', 0))
    order_dir = req.args.get('order[0][dir]', 'desc')

    order_column = columns_map.get(order_index, sortBy)
    if order_column:
        order_by = f"-{order_column}" if order_dir == 'desc' else order_column
        query = query.order_by(order_by)

    total = query.count()
    results = query.skip(start).limit(length)
    return results, total

def get_columns_map(*fields):
    """
    Usage: get_columns_map('id', 'user', 'name', ...)
    """
    return {i + 1: field for i, field in enumerate(fields)}
    
from werkzeug.exceptions import NotFound

def get_instance_or_404(model, obj_id, model_name="Object"):
    instance = model.objects(id=obj_id).first()
    if not instance:
        return error_response(f"{model_name} not found", 404)
    return instance

def serialize_instance(instance, exclude_fields=None, depth=1):
    if not instance:
        return None

    exclude_fields = exclude_fields or []
    data = {}

    for field_name, field_type in getattr(instance, "_fields", {}).items():
        if field_name in exclude_fields:
            continue

        value = getattr(instance, field_name)

        try:
            if isinstance(value, Document) and depth > 0:
                data[field_name] = serialize_instance(value, exclude_fields=None, depth=depth - 1)

            elif isinstance(value, list) and depth > 0:
                # handle list of documents
                data[field_name] = [
                    serialize_instance(v, exclude_fields=None, depth=depth-1) if isinstance(v, Document) else v
                    for v in value
                ]

            elif isinstance(value, datetime):
                data[field_name] = value.strftime('%Y-%m-%d %H:%M:%S')

            elif field_name == "id":
                data[field_name] = str(value)

            else:
                data[field_name] = str(value) if not isinstance(value, (str, int, float, bool, type(None))) else value

        except Exception as e:
            data[field_name] = str(value)

    return data

def populate_instance(instance, data, exclude_fields=None):
    exclude_fields = exclude_fields or []
    for field, value in data.items():
        if field in instance._fields and field not in exclude_fields:
            setattr(instance, field, value)
    return instance



def handle_exceptions():
    def decorator(func):
        @wraps(func)
        def wrapper (*args, **kwargs):
            try:
                return func(*args, **kwargs)
            except Exception as e:
                return error_response(f"Error response : {str(e)}", 500)
        return wrapper
    return decorator






def inquiry_Order_Email_Html(inquiry):
    currentYear = datetime.now().year 

    return f"""
<html>
  <body style="margin:0; padding:20px; background:#f4f4f4; font-family:Arial, sans-serif;">

    <!-- OUTER CARD -->
    <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 6px 18px rgba(0,0,0,0.08);">

        <!-- HEADER -->
        <div style="background:black; position:relative; padding:30px 20px; text-align:center;">
            <!-- LOGO -->
            <img src="/static/img/appLogo/appLogo.png"
                 style="width:110px; margin-bottom:10px; position:relative; z-index:2;" />

            <!-- TITLE -->
            <h2 style="margin:0; color:#2563EB; font-weight:600; letter-spacing:0.5px; position:relative; z-index:2;">
                New Inquiry Received
            </h2>
        </div>

        <!-- BODY -->
        <div style="background:black; padding:35px 30px;">

            <h3 style="margin-top:0; margin-bottom:25px; 
                       color:#2563EB; font-size:18px; font-weight:600;">
                Inquiry Details
            </h3>

            <!-- DETAILS CARD -->
            <div style="background:#111; padding:25px; border-radius:10px; border:1px solid #222;">

                <!-- NAME -->
                <div style="margin-bottom:18px;">
                    <div style="font-size:13px; font-weight:bold; color:#2563EB;">Name</div>
                    <div style="font-size:15px; color:white;">
                        {inquiry.name}
                    </div>
                </div>

                <!-- EMAIL -->
                <div style="margin-bottom:18px;">
                    <div style="font-size:13px; font-weight:bold; color:#2563EB;">Email</div>
                    <div style="font-size:15px; color:white;">
                        {inquiry.email}
                    </div>
                </div>

                <!-- PHONE -->
                <div style="margin-bottom:18px;">
                    <div style="font-size:13px; font-weight:bold; color:#2563EB;">Phone</div>
                    <div style="font-size:15px; color:white;">
                        {inquiry.phone}
                    </div>
                </div>

                <!-- MESSAGE -->
                <div>
                    <div style="font-size:13px; font-weight:bold; color:#2563EB; margin-bottom:6px;">
                        Message
                    </div>
                    <div style="font-size:15px; color:white; line-height:1.6; background:#000; padding:15px; border-radius:8px; border:1px solid #222;">
                        {inquiry.message}
                    </div>
                </div>

            </div>
        </div>

        <!-- FOOTER -->
        <div style="background:black; color:#2563EB; text-align:center; padding:18px; font-size:13px; border-top:1px solid #222;">
            © {currentYear} <span style="font-weight:bold;">Elite Pet Grooming </span><br>
            <span style="font-size:12px; color:#aaa;">Inquiry Notification</span>

            
        </div>

    </div>

  </body>
</html>
  """


def sendInquiryEmail(inquiry):
    html = inquiry_Order_Email_Html(inquiry)
    msg = MIMEMultipart("related")
    msg["Subject"] = f"New Inquiry - {inquiry.name}"
    msg["From"] = Config.SENDER_EMAIL
    msg["To"] = Config.SMTP_USER

    alt = MIMEMultipart("alternative")
    msg.attach(alt)
    alt.attach(MIMEText(html, "html"))

    with smtplib.SMTP(Config.SMTP_HOST, Config.SMTP_PORT) as server:
        server.starttls()
        server.login(Config.SMTP_USER, Config.SMTP_PASSWORD)
        server.sendmail(
            Config.SENDER_EMAIL,
            [Config.SMTP_USER],   
            msg.as_string()
        )


def bookingOrderHtml(order):
    from datetime import datetime
    currentYear = datetime.now().year 

    return f"""
    <html>
      <body style="margin:0; padding:20px; background:#f4f4f4; font-family:Arial, sans-serif;">

        <!-- OUTER CARD -->
        <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 6px 18px rgba(0,0,0,0.08);">

            <!-- HEADER -->
            <div style="background:black; position:relative; padding:30px 20px; text-align:center;">
                <!-- LOGO -->
                <img src="/static/img/appLogo/appLogo.png"
                     style="width:110px; margin-bottom:10px; position:relative; z-index:2;" />

                <!-- TITLE -->
                <h2 style="margin:0; color:#2563EB; font-weight:600; letter-spacing:0.5px; position:relative; z-index:2;">
                    New Pet Grooming Booking
                </h2>

                <div style="margin-top:8px; font-size:13px; color:#aaa; position:relative; z-index:2;">
                    A new grooming service request has been received
                </div>
            </div>

            <!-- BODY -->
            <div style="background:black; padding:35px 30px;">

                <h3 style="margin-top:0; margin-bottom:25px; 
                           color:#2563EB; font-size:18px; font-weight:600;">
                    Booking Details
                </h3>

                <!-- DETAILS CARD -->
                <div style="background:#111; padding:25px; border-radius:10px; border:1px solid #222;">

                    {detail_row("Customer Name", order.customerName)}
                    {detail_row("Contact Number", order.contactNumber)}
                    {detail_row("Pet Name", order.petName)}
                    {detail_row("Pet Age", order.petAge)}
                    {detail_row("Breed", order.breed)}
                    {detail_row("Other Breed", order.otherBreed)}
                    {detail_row("Service", order.service)}
                    {detail_row("Seperate Service", order.separateService)}
                    {detail_row("Appointment Date", order.appointmentDate)}
                    {detail_row("Appointment Time", order.appointmentTime)}

                </div>

            </div>

            <!-- FOOTER -->
            <div style="background:black; color:#2563EB; text-align:center; padding:18px; font-size:13px; border-top:1px solid #222;">
                © {currentYear} <span style="font-weight:bold;">Elite Pet Grooming</span><br>
                <span style="font-size:12px; color:#aaa;">Booking Notification</span>

            </div>

        </div>

      </body>
    </html>
    """


def detail_row(label, value):
    if not value:
        return ""
    return f"""
        <div style="margin-bottom:18px; padding-bottom:12px; border-bottom:1px solid #222;">
            <div style="font-size:12px; font-weight:bold; letter-spacing:0.4px; margin-bottom:6px; color:#FD5D51;">
                {label}
            </div>
            <div style="font-size:15px; color:white;">
                {value}
            </div>
        </div>
    """


    



def sendOrderInquiryEmail(inquiry):
    html = bookingOrderHtml(inquiry)
    msg = MIMEMultipart("related")
    msg["Subject"] = f"New Order Inquiry - {inquiry.customerName}"
    msg["From"] = Config.SENDER_EMAIL
    msg["To"] = Config.SMTP_USER

    alt = MIMEMultipart("alternative")
    msg.attach(alt)
    alt.attach(MIMEText(html, "html"))

    with smtplib.SMTP(Config.SMTP_HOST, Config.SMTP_PORT) as server:
        server.starttls()
        server.login(Config.SMTP_USER, Config.SMTP_PASSWORD)
        server.sendmail(
            Config.SENDER_EMAIL,
            [Config.SMTP_USER],   
            msg.as_string()
        )



