import express from 'express';
import { body, validationResult } from 'express-validator';
import Blog from '../models/Blog';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = express.Router();

// Get all published blogs (public)
router.get('/', async (req, res) => {
  try {
    const blogs = await Blog.find({ published: true })
      .sort({ publishedAt: -1 })
      .select('-content');

    res.json(blogs);
  } catch (error) {
    console.error('Get blogs error:', error);
    res.status(500).json({ message: 'Failed to fetch blogs' });
  }
});

// Get single blog by slug (public)
router.get('/:slug', async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug, published: true });

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    // Increment views
    blog.views += 1;
    await blog.save();

    res.json(blog);
  } catch (error) {
    console.error('Get blog error:', error);
    res.status(500).json({ message: 'Failed to fetch blog' });
  }
});

// Get all blogs including drafts (admin only)
router.get('/admin/all', authMiddleware, async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    console.error('Get all blogs error:', error);
    res.status(500).json({ message: 'Failed to fetch blogs' });
  }
});

// Create blog (admin only)
router.post(
  '/',
  authMiddleware,
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('excerpt').trim().notEmpty().withMessage('Excerpt is required'),
    body('content').trim().notEmpty().withMessage('Content is required'),
    body('tags').isArray().withMessage('Tags must be an array')
  ],
  async (req: AuthRequest, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { title, excerpt, content, coverImage, tags, published, featured } = req.body;

      // Generate slug from title
      const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      // Check if slug already exists
      const existingBlog = await Blog.findOne({ slug });
      if (existingBlog) {
        return res.status(400).json({ message: 'A blog with this title already exists' });
      }

      const blog = new Blog({
        title,
        slug,
        excerpt,
        content,
        coverImage,
        tags,
        published: published || false,
        featured: featured || false,
        author: {
          name: 'Admin',
          email: req.admin!.email
        }
      });

      await blog.save();

      res.status(201).json(blog);
    } catch (error) {
      console.error('Create blog error:', error);
      res.status(500).json({ message: 'Failed to create blog' });
    }
  }
);

// Update blog (admin only)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { title, excerpt, content, coverImage, tags, published, featured } = req.body;

    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    // Update fields
    if (title) blog.title = title;
    if (excerpt) blog.excerpt = excerpt;
    if (content) blog.content = content;
    if (coverImage !== undefined) blog.coverImage = coverImage;
    if (tags) blog.tags = tags;
    if (published !== undefined) blog.published = published;
    if (featured !== undefined) blog.featured = featured;

    await blog.save();

    res.json(blog);
  } catch (error) {
    console.error('Update blog error:', error);
    res.status(500).json({ message: 'Failed to update blog' });
  }
});

// Delete blog (admin only)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    console.error('Delete blog error:', error);
    res.status(500).json({ message: 'Failed to delete blog' });
  }
});

export default router;
