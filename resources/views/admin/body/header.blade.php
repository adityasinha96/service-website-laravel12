<header class="header">
    <div class="header-left">
    <button class="btn-toggle" id="sidebarToggle" aria-label="Toggle sidebar" aria-expanded="true">
        <i class="fa fa-bars"></i>
    </button>

    <a href="/" target="_blank" rel="noopener" class="btn-visit">
        <i class="fa fa-globe"></i>
        <span>Visit Website</span>
    </a>
    </div>

    <div class="header__right">
    <div class="search">
        <input type="text" placeholder="Search bookings, users…" />
    </div>

    <div class="profile" id="profileMenu">
        <button class="profile__btn" id="profileBtn" aria-haspopup="true" aria-expanded="false">
        <img src="{{asset('backend/assets/img/admin-profile.png')}}" alt="User" />
        <span>Admin</span>
        <i class="fa fa-chevron-down caret"></i>
        </button>

        <ul class="profile-menu" role="menu" aria-label="Profile menu">
        <li role="none">
            <a role="menuitem" href="#" id="manageProfileLink">
            <i class="fa fa-user-gear"></i> Manage Profile
            </a>
        </li>
        <li role="none">
            <a role="menuitem" href="{{ route('admin.logout') }}">
            <i class="fa fa-right-from-bracket"></i> Logout
            </a>
        </li>
        </ul>
    </div>
    </div>
</header>