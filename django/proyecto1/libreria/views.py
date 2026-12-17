from django.shortcuts import render

#vistas generales de la app

def home_view(request):
    return render(request, 'general/home.html')

def contacto_view(request):
    return render(request, 'general/contacto.html')