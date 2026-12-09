from django.db import models

# Create your models here.

class Person(models.Model):
    first_name = models.CharField(
        "Nombre",
        max_length=30
    )
    
    last_name = models.CharField(
        "Apellido",
        max_length=30
    )
    
    age = models.IntegerField(
        "Edad",
        default=18,
        help_text="Ingrese la edad de la persona"
    )
    
    dni = models.CharField(
        verbose_name="DNI",
        max_length=9,
        unique=True,
    )