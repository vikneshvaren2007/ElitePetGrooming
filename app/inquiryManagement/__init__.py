from flask import Blueprint

inquiry_management_bp=Blueprint('inquiry_management_bp', __name__)

from . import routes