from . controllers import *
from . import orderBp


@orderBp.post('/new')
def create_Order():
    return createOrder()