import { Module } from '@nestjs/common';
import { UsuariosModule } from '../usuarios/usuarios.module.js';
import { InsumosController } from './insumos.controller.js';
import { InsumosRepository } from './insumos.repository.js';
import { InsumosService } from './insumos.service.js';
import { MovimentacoesRepository } from './movimentacoes.repository.js';

@Module({
  // Para conferir o destinatário e mostrar o nome do responsável.
  imports: [UsuariosModule],
  controllers: [InsumosController],
  providers: [InsumosService, InsumosRepository, MovimentacoesRepository],
  // Exportado para o Dashboard (insumosARepor) e os relatórios.
  exports: [InsumosService],
})
export class InsumosModule {}