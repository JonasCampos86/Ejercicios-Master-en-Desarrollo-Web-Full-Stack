family1= Family.objects.create(
    name="Los Campos"
)

family2= Family.objects.create(
    name="Los Exposito"
)

los_campos = Family.objects.get(pk=1)
los_exposito = Family.objects.get(pk=2)

iris=Person.objects.create(
    family=family1,
    first_name="Iris",
    last_name="Campos",
    age=1,
    dni="12366678l"
)

pedro=Person.objects.create(
    family=family2,
    first_name="Pedro",
    last_name="Exposito",
    age=68,
    dni="12355578p"
)

violeta=Person.objects.create(
    family=family2,
    first_name="Violeta",
    last_name="Garcia-Morales",
    age=67,
    dni="22355578p"
)


for person in Person.objects.all():
    print(person)