from flask import Blueprint

orderBp = Blueprint("orderBp", __name__)

from . import routes