from django.shortcuts import render

#vistas generales de la app

def home_view(request):
    return render(request, 'core/home.html')

def contacto_view(request):
    return render(request, 'core/contacto.html')

def login_view(request):
    return render(request, 'core/login.html')

def registro_view(request):
    return render(request, 'core/registro.html')

def sobre_nosotros_view(request):
    return render(request, 'core/sobre_nosotros.html')
