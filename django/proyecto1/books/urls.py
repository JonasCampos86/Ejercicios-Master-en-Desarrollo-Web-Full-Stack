"""
URL configuration for libreria project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/4.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.urls import path

from .views import autores_view, autor_detail_view, libro_view, editoriales_view

app_name = "books"
urlpatterns = [ 
    path("editoriales/", editoriales_view, name="editoriales_list"),
    path("libros/", libro_view, name="libros_list"),
    path("autores/", autores_view, name="autores_list"),
    path("autores/<int:autor_id>/", autor_detail_view, name="autor_detail"),
   
] 