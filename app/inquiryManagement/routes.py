from . import inquiry_management_bp
from . controllers import *
from flask import request

@inquiry_management_bp.post('/new')
def add_Inquiry():
    data = request.get_json()
    return addInquiry(data)

