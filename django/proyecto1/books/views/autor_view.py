from django.shortcuts import render
from datetime import date

# Create your views here.

def autores_view(request):
    autores = [
        {"id": 1, "nombre": "Gabriel García Márquez", "nacionalidad": "Colombiano", "fecha_nacimiento": date(1927,3,6)},
        {"id": 2, "nombre": "Isabel Allende", "nacionalidad": "Chilena", "fecha_nacimiento": date(1942,8, 2)},
        {"id": 3, "nombre": "Mario Vargas Llosa", "nacionalidad": "Peruano", "fecha_nacimiento": date(1936,3,28)},
    ]
    
    context = {
        "autores": autores,
        "titulo": "Hola esto es una prueba"
    }
    
    return render(request, 'autores/autores.html', context)

def autor_detail_view(request, autor_id):
    autores = [
        {"id": 1, "nombre": "Gabriel García Márquez", "nacionalidad": "Colombiano", "fecha_nacimiento": date(1927, 3, 6)},
        {"id": 2, "nombre": "Isabel Allende", "nacionalidad": "Chilena", "fecha_nacimiento": date(1942, 8, 2)},
        {"id": 3, "nombre": "Mario Vargas Llosa", "nacionalidad": "Peruano", "fecha_nacimiento": date(1936, 3, 28)},
    ]
    
    
    context = {
        "autor": None,
    }
    
    for autor in autores:
        if autor["id"] == autor_id:
            context["autor"] = autor
            break
    
    if context["autor"] is None:
        return render(
            request,
            "autores/autor_detail.html",
            {"autor": None, "titulo": "Detalle del autor"},
            status=404,
        )
    
    context = {
        "autor": context["autor"],
        "titulo": f"Detalle del autor: {context['autor']['nombre']}"
    }
    
    return render(request, 'autores/autor_detail.html', context)    
