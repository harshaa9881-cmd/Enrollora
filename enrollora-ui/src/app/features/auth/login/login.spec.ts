
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { Login } from './login';
import { AuthService } from '../../../core/auth/auth.service';
import { Router } from '@angular/router';

describe('Login', () => {

  let component: Login;
  let fixture: ComponentFixture<Login>;

  const authServiceMock = {
    login: vi.fn(),
    register: vi.fn()
  };

  const routerMock = {
    navigate: vi.fn()
  };

  beforeEach(async () => {

    vi.clearAllMocks();

    await TestBed.configureTestingModule({
      imports: [Login],

      providers: [
        {
          provide: AuthService,
          useValue: authServiceMock
        },
        {
          provide: Router,
          useValue: routerMock
        }
      ]

    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  // Test 1: Component creation
  it('should create the login component', () => {

    expect(component).toBeTruthy();

  });

  // Test 2: Initial values
  it('should have initial values', () => {

    expect(component.loginRequest).toEqual({
      email: '',
      password: ''
    });

    expect(component.isLoading).toBe(false);

    expect(component.errorMessage).toBe('');

  });

});
