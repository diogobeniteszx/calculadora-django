from django.db import models

# Create your models here.
class Calculo(models.Model):
    expressao = models.CharField(max_length=20)
    resultado = models.FloatField()
    data = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.expressao} = {self.resultado}"