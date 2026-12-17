
from django.urls import path



from .views import home_view, contacto_view, login_view, registro_view, sobre_nosotros_view

app_name = "core"

urlpatterns = [ 
    path("", home_view),
    path("home/", home_view, name="home"),
    path("sobre-nosotros/", sobre_nosotros_view, name="sobre_nosotros"),
    path("registro/", registro_view, name="registro"),
    path("login/", login_view, name="login"),
    path("contacta-con-nosotros/", contacto_view, name="contacto"),
    
] 