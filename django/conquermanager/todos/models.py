from django.db import models


# Create your models here.

class Family(models.Model):
    name = models.CharField(
        "Nombre",
        max_length=100
    )

    def __str__(self):
        return self.name

class Person(models.Model):
    family = models.ManyToManyField(
        Family
    )
    
    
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
    
    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.age} años) (Familia/s: {', '.join([f.name for f in self.family.all()])})"
    
    class Meta:
        ordering = ['age']