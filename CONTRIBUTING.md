# Contributing Guidelines

## Welcome!

Thank you for your interest in contributing to the AI Desktop Hacker Toolkit. This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Use ethical and legal security practices only
- No support for illegal activities
- Report security vulnerabilities responsibly

## How to Contribute

### Reporting Bugs

1. Check if the issue already exists
2. Describe the bug clearly
3. Include steps to reproduce
4. Provide expected vs actual behavior
5. Include your environment details

### Suggesting Features

1. Check if feature is already requested
2. Describe the use case
3. Explain the expected behavior
4. Include any relevant examples

### Code Contributions

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Follow the coding standards
4. Add tests if applicable
5. Commit with clear messages
6. Push to your fork
7. Create a Pull Request

## Coding Standards

### Python (Backend)

```python
# Use type hints
def scan_headers(url: str) -> Dict[str, Any]:
    pass

# Follow PEP 8
# - 4 spaces for indentation
# - Line length: 100 characters
# - Use descriptive names

# Add docstrings
def start_recon(url: str, modules: Optional[List[str]] = None) -> ReconResult:
    """
    Start reconnaissance scan.
    
    Args:
        url: Target URL
        modules: List of modules to run
        
    Returns:
        ReconResult with findings
        
    Raises:
        ScanException: If scan fails
    """
```

### TypeScript (Frontend)

```typescript
// Use strict types
interface ScanResult {
  success: boolean;
  issues: ScanIssue[];
}

// Use const for immutability
const API_URL = 'http://localhost:8000';

// Add JSDoc comments
/**
 * Scan target for security headers
 * @param url - Target URL
 * @returns Promise with scan results
 */
async function scanHeaders(url: string): Promise<ScanResult> {
  // ...
}
```

## Project Structure

When adding new features:

**Backend Module:**
```
backend/modules/
├── new_module.py          # Implementation
└── __init__.py            # Exports
```

**Frontend Feature:**
```
src/
├── components/NewComponent.tsx
├── pages/NewPage.tsx
└── lib/newApi.ts          # API calls
```

## Testing

### Backend Tests
```bash
cd backend
pytest tests/
```

### Frontend Tests
```bash
npm test
```

### Linting
```bash
# Frontend
npm run lint

# Backend (if applicable)
pylint backend/
```

## Commit Messages

Use clear, descriptive commit messages:

```
feat: Add SSL certificate scanning module
fix: Correct CORS header configuration
docs: Update API documentation
style: Format code according to PEP 8
refactor: Simplify header scanner logic
test: Add unit tests for OSINT module
```

Format: `<type>: <description>`

Types:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `style:` Code formatting
- `refactor:` Code reorganization
- `test:` Tests
- `chore:` Build/dependency updates

## Pull Request Process

1. Update documentation if needed
2. Add tests for new functionality
3. Ensure all tests pass
4. Include a clear PR description
5. Link related issues
6. Request review from maintainers
7. Address feedback

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update

## Related Issues
Closes #(issue number)

## Testing
Describe how to test these changes

## Checklist
- [ ] Code follows style guidelines
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No breaking changes
```

## Development Setup

1. Clone the repository
2. Run setup script: `./setup.sh` (Linux/Mac) or `setup.bat` (Windows)
3. Create `.env.local` from `.env.example`
4. Follow backend and frontend setup guides

## Adding a New Module

### Python Backend Module

1. Create file in `backend/modules/new_module.py`
2. Inherit from `BaseModule`
3. Implement required methods
4. Register in `backend/modules/registry.py`

```python
from .base_module import BaseModule

class NewModule(BaseModule):
    """Description of module"""
    
    def __init__(self, target: str):
        super().__init__(target)
        self.name = "new_module"
        self.description = "Module description"
    
    async def run(self) -> Dict[str, Any]:
        """Execute scan"""
        try:
            # Implementation
            return {"success": True, "results": {}}
        except Exception as e:
            self.logger.error(f"Module error: {e}")
            return {"success": False, "error": str(e)}
```

## Documentation

- Update relevant `.md` files
- Add code comments for complex logic
- Include usage examples
- Keep README.md current

## Performance Considerations

- Avoid blocking operations
- Use async/await properly
- Implement timeouts
- Cache expensive operations
- Monitor memory usage

## Security Practices

- Validate all inputs
- Don't log sensitive data
- Use environment variables for secrets
- Follow OWASP guidelines
- Test for SQL injection, XSS, etc.

## Getting Help

- Check existing issues and PRs
- Review documentation
- Ask in discussions
- Contact maintainers

## Recognition

Contributors will be recognized in:
- CONTRIBUTORS.md
- Release notes
- GitHub contributors page

## License

By contributing, you agree that your contributions will be licensed under the project's license.

---

Thank you for contributing to making security testing tools accessible and ethical!
