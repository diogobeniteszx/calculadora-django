from django.shortcuts import render, redirect
from .models import Calculo

# Create your views here.
def calculadora(request):
    resultado = None

    if request.method == 'POST':
        if 'limpar' in request.POST:
            Calculo.objects.all().delete()
            return redirect('calculadora')

        expressao = request.POST.get('expressao')

        try:
            resultado = eval(expressao)

            Calculo.objects.create(
                expressao=expressao,
                resultado=resultado
            )
        except:
            resultado = 'Erro'

    historico = Calculo.objects.all().order_by('-data')

    return render(request, 'core/calculadora.html', {
        'resultado': resultado,
        'historico': historico
    })