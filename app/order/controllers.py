from models import *
from app.utils.utils import *
from datetime import datetime
from flask import request


@handle_exceptions()
def createOrder():
    data = request.get_json()
    if error := validate_required_fields(data, [
        "customerName", "contactNumber", "service"
    ]):
        return error
    
    order = populate_instance(
        Order(), data
    )

    order.customerName = data.get("customerName")
    order.contactNumber = data.get("contactNumber")
    order.petName = data.get("petName")
    order.petAge = data.get("petAge")
    order.breed = data.get("breed")
    order.otherBreed = data.get("otherBreed")
    order.service = data.get("service")
    order.separateService = data.get("separateService")
    order.appointmentDate = data.get("appointmentDate")
    order.appointmentTime = data.get("appointmentTime")

    sendOrderInquiryEmail(order)
    return success_response(
        "Booked Successfully 🚀, Our Team will call back to you soon !..."
    )
