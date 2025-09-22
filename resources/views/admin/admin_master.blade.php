<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Admin Panel - Dashboard</title>

  <!-- CSS -->
  <link rel="stylesheet" href="{{asset('backend/assets/css/style.css')}}" />

  <!-- Fonts & Icons -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>

<body class="has-sidebar">

    <!-- Sidebar -->
    @include('admin.body.sidebar')
    <!-- Sidebar End-->

  <!-- WRAPPER: must contain header + main -->
  <div class="wrapper">

    <!-- Header -->
    @include('admin.body.header')
    <!-- Header Ends-->

    <!-- Main content -->
    @yield('admin')
    <!-- Main content End-->

    <!-- Sticky Footer -->
    @include('admin.body.footer')
    <!-- Sticky Footer End -->
    
  </div><!-- /wrapper -->

  <!-- Scripts -->
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
  <script src="{{asset('backend/assets/js/main.js')}}"></script>
</body>
</html>
