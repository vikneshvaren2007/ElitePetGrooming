from mongoengine import *
from datetime import datetime
from uuid import uuid4


class InquiryManagement(Document):
    meta = {
        "collection":"inquiry"
    }
    
    id=StringField(primary_key=True,default=lambda:str(uuid4()))
    name = StringField(required = True)
    phone = StringField(required = True)
    email = StringField()
    message = StringField()
    addedTime = DateTimeField(default=datetime.now())

class Order(Document):
    meta = {
        "collection":"order"
    }

    id=StringField(primary_key=True, default=lambda:str(uuid4()))
    customerName = StringField(required = True)
    contactNumber = StringField(required = True)
    petName = StringField()
    petAge = StringField()
    breed = StringField()
    otherBreed = StringField()
    service = StringField(required = True)
    appointmentDate=StringField()
    appointmentTime = StringField()
    separateService = StringField()
    addedTime = DateTimeField(default=datetime.now())