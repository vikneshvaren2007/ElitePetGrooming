from models import *
from app.utils.utils import *

@handle_exceptions()
def addInquiry(data):
     if (error := validate_required_fields(data,["name","phone"])):
         return error
    
     inquiry=populate_instance(InquiryManagement(),data)
     
     sendInquiryEmail(inquiry)

     return success_response("Inquiry submitted successfully. We’ll get back to you soon!", status_code=200)


