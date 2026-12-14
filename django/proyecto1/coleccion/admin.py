from django.contrib import admin
from coleccion.models import Libro, Editorial, Autor

# Register your models here.


class LibroInline(admin.StackedInline):
    model = Libro
    extra = 1

@admin.register(Autor)
class AutorAdmin(admin.ModelAdmin):
    list_display = ('nombre', 'apellido', 'fecha_nacimiento', 'email')
    ordering = ['nombre']
    
    

@admin.register(Editorial)
class EditorialAdmin(admin.ModelAdmin):
    list_display = ('nombre', 'ciudad', 'telefono', 'email', 'sitio_web', 'fecha_fundacion')
    list_filter = ('fecha_fundacion',)
    inlines = [LibroInline,]
    
@admin.register(Libro)
class LibroAdmin(admin.ModelAdmin):
    list_display = ('titulo', 'isbn', 'fecha_publicacion', 'numero_paginas', 'idioma', 'editorial', 'is_out_of_stock')
    list_filter = ('editorial', 'idioma')
    search_fields = ['titulo', 'isbn', 'autores__nombre', 'autores__apellido']
    filter_horizontal = ('autores',)
    


