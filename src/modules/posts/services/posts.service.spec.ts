import { Test, TestingModule } from '@nestjs/testing';
import { DataSource } from 'typeorm';
import { PostsService } from './posts.service';

describe('PostsService', () => {
  let service: PostsService;
  let dataSource: jest.Mocked<DataSource>;

  const mockPost = {
    id: 'post-uuid',
    user_id: 'user-uuid',
    content: 'Mi primera publicación',
    created_at: new Date(),
    updated_at: new Date(),
  };

  beforeEach(async () => {
    const mockQuery = jest.fn();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PostsService,
        {
          provide: DataSource,
          useValue: { query: mockQuery },
        },
      ],
    }).compile();

    service = module.get<PostsService>(PostsService);
    dataSource = module.get(DataSource) as jest.Mocked<DataSource>;

    jest.clearAllMocks();
  });

  describe('create', () => {
    it('crea un post y devuelve el post creado', async () => {
      (dataSource.query as jest.Mock).mockResolvedValue([mockPost]);

      const result = await service.create('user-uuid', {
        content: 'Mi primera publicación',
      });

      expect(dataSource.query).toHaveBeenCalledWith(
        'SELECT * FROM create_post($1, $2)',
        ['user-uuid', 'Mi primera publicación'],
      );
      expect(result).toEqual(mockPost);
    });

    it('lanza error cuando la función no devuelve filas', async () => {
      (dataSource.query as jest.Mock).mockResolvedValue([]);

      await expect(
        service.create('user-uuid', { content: 'Texto' }),
      ).rejects.toThrow('create_post returned no row');
    });
  });

  describe('getFeed', () => {
    it('devuelve la lista de posts del feed', async () => {
      const posts = [mockPost];
      (dataSource.query as jest.Mock).mockResolvedValue(posts);

      const result = await service.getFeed({ limit: 20, offset: 0 });

      expect(dataSource.query).toHaveBeenCalledWith(
        'SELECT * FROM get_posts_feed($1, $2)',
        [20, 0],
      );
      expect(result).toEqual(posts);
    });

    it('usa valores por defecto cuando limit y offset no se especifican', async () => {
      (dataSource.query as jest.Mock).mockResolvedValue([]);

      await service.getFeed({});

      expect(dataSource.query).toHaveBeenCalledWith(
        'SELECT * FROM get_posts_feed($1, $2)',
        [20, 0],
      );
    });

    it('devuelve array vacío cuando la query devuelve null', async () => {
      (dataSource.query as jest.Mock).mockResolvedValue(null);

      const result = await service.getFeed({ limit: 10, offset: 0 });

      expect(result).toEqual([]);
    });
  });
});
