from django.db import models
from .editorial_model import Editorial
from .autor_model import Autor


# Modelo para Libros
class Libro(models.Model):
    titulo = models.CharField(max_length=300)
    isbn = models.CharField(max_length=13, unique=True)
    fecha_publicacion = models.DateField()
    numero_paginas = models.IntegerField()
    
    LANGUAGE_CHOICES = [
        ('es', 'Español'),
        ('en', 'Inglés'),]
    
    idioma = models.CharField(max_length=2, choices=LANGUAGE_CHOICES, default='es')
    descripcion = models.TextField(blank=True, null=True)
    editorial = models.ForeignKey(Editorial, on_delete=models.CASCADE, blank=True, null=True, related_name="books")
    autores = models.ManyToManyField(Autor)
    genero = models.CharField(max_length=100, blank=True, null=True)
    precio = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    is_out_of_stock = models.BooleanField('Está fuera de stock', default=False)

    def __str__(self):
        return self.titulo