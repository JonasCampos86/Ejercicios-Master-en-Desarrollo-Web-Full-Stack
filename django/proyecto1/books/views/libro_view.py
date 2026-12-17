from django.shortcuts import render

# Create your views here.

def libro_view(request):
    return render(request, 'libros/libros.html')
